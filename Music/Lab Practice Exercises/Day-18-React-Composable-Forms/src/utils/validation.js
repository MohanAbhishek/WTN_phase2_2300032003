const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Roll number format: 6 to 12 alphanumeric characters (e.g., 23CSE101 or 2300032003)
const ROLL_NUMBER_REGEX = /^[A-Za-z0-9]{6,12}$/;

export function validateStudentForm(values) {
  const errors = {};

  if (!values.studentName || !values.studentName.trim()) {
    errors.studentName = 'Student name is required.';
  } else if (values.studentName.trim().length < 2) {
    errors.studentName = 'Student name must be at least 2 characters.';
  }

  if (!values.rollNumber || !values.rollNumber.trim()) {
    errors.rollNumber = 'Roll number is required.';
  } else if (!ROLL_NUMBER_REGEX.test(values.rollNumber.trim())) {
    errors.rollNumber = 'Roll number must be 6-12 alphanumeric characters (e.g., 23CSE101).';
  }

  if (!values.email || !values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.department || !values.department.trim()) {
    errors.department = 'Please select a department.';
  }

  if (!values.gender || !values.gender.trim()) {
    errors.gender = 'Please select a gender.';
  }

  return errors;
}
