import { useState, useCallback } from 'react';

export const useForm = (initialValues, validate) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    
    setValues((prev) => {
      const nextValues = { ...prev, [name]: val };
      
      // Live validation on change if the field has been touched or has errors
      if (touched[name] || errors[name]) {
        const validationErrors = validate(nextValues);
        setErrors((prevErrors) => {
          const newErrors = { ...prevErrors };
          if (validationErrors[name]) {
            newErrors[name] = validationErrors[name];
          } else {
            delete newErrors[name];
          }
          return newErrors;
        });
      }
      
      return nextValues;
    });
  }, [touched, errors, validate]);

  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    
    // Validate on blur
    const validationErrors = validate(values);
    setErrors((prevErrors) => {
      const newErrors = { ...prevErrors };
      if (validationErrors[name]) {
        newErrors[name] = validationErrors[name];
      } else {
        delete newErrors[name];
      }
      return newErrors;
    });
  }, [values, validate]);

  const handleSubmit = useCallback((e, onSubmit) => {
    if (e) e.preventDefault();
    
    // Touch all fields to trigger full validation visual state
    const allTouched = Object.keys(values).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      setSubmitSuccess(false);
      
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        if (onSubmit) {
          onSubmit(values);
        }
      }, 1500);
    }
  }, [values, validate]);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
    setSubmitSuccess(false);
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    submitSuccess,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    setValues,
    setErrors,
    setSubmitSuccess
  };
};
