import type { FC, JSX } from "react";
import { useForm, type FieldError, type SubmitHandler } from "react-hook-form";
import type { IOption } from "src/interfaces/option.interface";
import { HookFormCheckboxInput } from "../ui/input/checkbox.input";
import { HookFormTextInput } from "../ui/input/text.input";
import { HookFormDateInput } from "../ui/input/date.input";
import { HookFormTimeInput } from "../ui/input/time.input";
import { HookFormMultiSelect } from "../ui/input/select/multi.select";
import { HookFormSingleSelect } from "../ui/input/select/single.select";
import { HookFormTextareaInput } from "../ui/input/textarea.input";
import { PrimaryButton } from "../ui/button/primary.button";
import { SecondaryButton } from "../ui/button/secondary.button";

type Inputs = {
  textInput: string;
  textareaInput: string;
  dateInput: Date | null;
  timeInput: string | null;
  checkboxInput: boolean;
  singleSelectInput: IOption;
  multiSelectInput: IOption[];
};

export const DemoForm: FC = (): JSX.Element => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();

  const handleFormSubmit: SubmitHandler<Inputs> = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <HookFormTextInput
          name="textInput"
          control={control}
          label="Text Input"
          rules={{ required: "This field is required" }}
          error={errors.textInput as FieldError}
          type="text"
          placeholder="Enter your text"
          defaultValue=""
        />

        <HookFormDateInput
          name="dateInput"
          control={control}
          label="Date Input"
          rules={{ required: "This field is required" }}
          error={errors.dateInput as FieldError}
        />

        <HookFormTimeInput
          name="timeInput"
          control={control}
          label="Time Input"
          rules={{ required: "This field is required" }}
          error={errors.timeInput as FieldError}
          onChange={(time) => console.log(time)}
        />

        <HookFormSingleSelect
          name="singleSelectInput"
          control={control}
          label="Single Select"
          rules={{ required: "This field is required" }}
          error={errors.singleSelectInput as FieldError}
          options={[
            { label: "Option 1", value: "option-1" },
            { label: "Option 2", value: "option-2" },
            { label: "Option 3", value: "option-3" },
          ]}
          placeholder="Select an option"
          onChange={(value) => console.log(value)}
        />

        <HookFormMultiSelect
          name="multiSelectInput"
          control={control}
          label="Multi Select"
          rules={{ required: "This field is required" }}
          error={errors.multiSelectInput as FieldError}
          options={[
            { label: "Option 1", value: "option-1" },
            { label: "Option 2", value: "option-2" },
            { label: "Option 3", value: "option-3" },
          ]}
          placeholder="Select an option"
          onChange={(values) => console.log(values)}
        />
        
        <HookFormTextareaInput
          name="textareaInput"
          control={control}
          label="Textarea Input"
          rules={{ required: "This field is required" }}
          error={errors.textareaInput as FieldError}
          rows={4}
          onChange={(value) => console.log(value)}
          placeholder="Enter your text"
        />

        <HookFormCheckboxInput
          name="checkboxInput"
          control={control}
          label="Checkbox Input"
          rules={{ required: "This field is required" }}
          error={errors.checkboxInput as FieldError}
          onChange={(value) => console.log(value)}
        />
      </div>

      <div className="flex justify-between">
        <SecondaryButton type="button" outline shape="circle" className="!px-8">
          Previous
        </SecondaryButton>
        <PrimaryButton type="submit" shape="circle" className="!px-8">
          Next Step
        </PrimaryButton>
      </div>
    </form>
  );
};
