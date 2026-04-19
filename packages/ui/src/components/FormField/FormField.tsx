import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import MenuItem from "@mui/material/MenuItem";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { styled } from "@mui/material/styles";
import type { CheckboxProps } from "@mui/material/Checkbox";
import type { RadioGroupProps } from "@mui/material/RadioGroup";
import type { TextFieldProps } from "@mui/material/TextField";
import { tokens } from "../../tokens";
import type { FormFieldProps } from "./FormField.types";

const Root = styled(FormControl)({
  gap: tokens.spacing[2]
});

export const FormField = ({
  label,
  helpText,
  errorText,
  required = false,
  fullWidth = true,
  kind = "text",
  options = [],
  textFieldProps,
  selectProps,
  checkboxProps,
  radioProps,
  value,
  defaultValue,
  onChange,
  name
}: FormFieldProps) => {
  const helper = errorText ?? helpText;
  const hasError = Boolean(errorText);

  const labelNode = label ? (
    <FormLabel required={required} error={hasError}>
      {label}
    </FormLabel>
  ) : null;

  const checkboxStateProps =
    value !== undefined
      ? { checked: Boolean(value) }
      : { defaultChecked: Boolean(defaultValue) };

  const textValueProps =
    value !== undefined
      ? { value: value as TextFieldProps["value"] }
      : { defaultValue: defaultValue as TextFieldProps["defaultValue"] };

  const radioValueProps =
    value !== undefined
      ? { value: value as string }
      : { defaultValue: defaultValue as string };

  return (
    <Root error={hasError} required={required} fullWidth={fullWidth}>
      {kind === "checkbox" ? (
        <FormControlLabel
          control={
            <Checkbox
              name={name}
              onChange={onChange as CheckboxProps["onChange"]}
              {...checkboxStateProps}
              {...checkboxProps}
            />
          }
          label={label}
        />
      ) : (
        labelNode
      )}

      {kind === "text" ? (
        <TextField
          name={name}
          onChange={onChange as TextFieldProps["onChange"]}
          error={hasError}
          {...textValueProps}
          {...textFieldProps}
        />
      ) : null}

      {kind === "select" ? (
        <TextField
          select
          name={name}
          onChange={onChange as TextFieldProps["onChange"]}
          error={hasError}
          {...textValueProps}
          {...textFieldProps}
          SelectProps={selectProps}
        >
          {options.map((option) => (
            <MenuItem key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
      ) : null}

      {kind === "radio" ? (
        <Stack spacing={1}>
          <RadioGroup
            name={name}
            onChange={onChange as RadioGroupProps["onChange"]}
            {...radioValueProps}
          >
            {options.map((option) => (
              <FormControlLabel
                key={option.value}
                value={option.value}
                control={<Radio {...radioProps} />}
                label={option.label}
                disabled={option.disabled}
              />
            ))}
          </RadioGroup>
        </Stack>
      ) : null}

      {helper ? <FormHelperText>{helper}</FormHelperText> : null}
    </Root>
  );
};
