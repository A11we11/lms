import type { FormEvent } from "react";
import { Button } from "../ui/button";
import FormControls, { type FormControlItem } from "./form-controls";

// Props for CommonForm
interface CommonFormProps {
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
  buttonText?: string;
  formControls?: FormControlItem[];
  formData: Record<string, any>;
  setFormData: (data: Record<string, any>) => void;
  isButtonDisabled?: boolean;
}

function CommonForm({
  handleSubmit,
  buttonText,
  formControls = [],
  formData,
  setFormData,
  isButtonDisabled = false,
}: CommonFormProps) {
  return (
    <form onSubmit={handleSubmit}>
      {/* render form controls here */}
      <FormControls
        formControls={formControls}
        formData={formData}
        setFormData={setFormData}
      />
      <Button disabled={isButtonDisabled} type="submit" className="mt-5 w-full">
        {buttonText || "Submit"}
      </Button>
    </form>
  );
}

export default CommonForm;
