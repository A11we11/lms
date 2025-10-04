const paypal = require("@paypal/paypal-server-sdk");
const client = require("../../helpers/paypal.js");
const Order = require("../../models/Order");
const Course = require("../../models/Course");
const StudentCourses = require("../../models/StudentCourses");

// Create PayPal order
const createOrder = async (req, res) => {
  try {
    const {
      userId,
      userName,
      userEmail,
      orderStatus,
      paymentMethod,
      paymentStatus,
      orderDate,
      instructorId,
      instructorName,
      courseImage,
      courseTitle,
      courseId,
      coursePricing,
    } = req.body;

    // Build PayPal order request
    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer("return=representation");
    request.requestBody({
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: "USD",
            value: coursePricing.toFixed(2),
          },
          description: courseTitle,
        },
      ],
      application_context: {
        brand_name: "Your LMS",
        landing_page: "LOGIN",
        user_action: "PAY_NOW",
        return_url: `${process.env.CLIENT_URL}/payment-return`,
        cancel_url: `${process.env.CLIENT_URL}/payment-cancel`,
      },
    });

    // Call PayPal API
    const order = await client().execute(request);

    // Save order in DB
    const newlyCreatedCourseOrder = new Order({
      userId,
      userName,
      userEmail,
      orderStatus,
      paymentMethod,
      paymentStatus,
      orderDate,
      instructorId,
      instructorName,
      courseImage,
      courseTitle,
      courseId,
      coursePricing,
      paymentId: order.result.id, // store PayPal order id
    });

    await newlyCreatedCourseOrder.save();

    // Find approval URL for frontend redirect
    const approveUrl = order.result.links.find(
      (link) => link.rel === "approve"
    ).href;

    res.status(201).json({
      success: true,
      data: {
        approveUrl,
        orderId: newlyCreatedCourseOrder._id,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Error while creating PayPal order",
    });
  }
};

// Capture order after approval
const capturePaymentAndFinalizeOrder = async (req, res) => {
  try {
    /*  const { orderId } = req.body; // PayPal order id */

    const { paymentId, payerId, orderId } = req.body; // Get all three parameters

    // Capture payment
    // Use paymentId for the PayPal capture (not orderId)
    const request = new paypal.orders.OrdersCaptureRequest(paymentId);
    request.requestBody({});
    const capture = await client().execute(request);

    if (capture.result.status !== "COMPLETED") {
      return res.status(400).json({
        success: false,
        message: "Payment not completed",
      });
    }

    // Find your DB order by PayPal orderId
    let order = await Order.findOne(orderId);
    /* let order = await Order.findOne({ paymentId: orderId }); */

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    order.paymentStatus = "paid";
    order.orderStatus = "confirmed";
    order.payerId = capture.result.payer.payer_id;

    await order.save();

    // Update StudentCourses
    const studentCourses = await StudentCourses.findOne({
      userId: order.userId,
    });

    if (studentCourses) {
      studentCourses.courses.push({
        courseId: order.courseId,
        title: order.courseTitle,
        instructorId: order.instructorId,
        instructorName: order.instructorName,
        dateOfPurchase: order.orderDate,
        courseImage: order.courseImage,
      });
      await studentCourses.save();
    } else {
      const newStudentCourses = new StudentCourses({
        userId: order.userId,
        courses: [
          {
            courseId: order.courseId,
            title: order.courseTitle,
            instructorId: order.instructorId,
            instructorName: order.instructorName,
            dateOfPurchase: order.orderDate,
            courseImage: order.courseImage,
          },
        ],
      });
      await newStudentCourses.save();
    }

    // Update Course with new student
    await Course.findByIdAndUpdate(order.courseId, {
      $addToSet: {
        students: {
          studentId: order.userId,
          studentName: order.userName,
          studentEmail: order.userEmail,
          paidAmount: order.coursePricing,
        },
      },
    });

    res.status(200).json({
      success: true,
      message: "Order confirmed",
      data: order,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Error capturing PayPal order",
    });
  }
};

module.exports = {
  createOrder,
  capturePaymentAndFinalizeOrder,
};
