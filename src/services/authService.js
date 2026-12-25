export function validateLogin(values) {
  const errors = {};
  if (!values.email?.trim()) {
    errors.email = 'يرجى إدخال البريد الإلكتروني أو رقم الهاتف.';
  }
  if (!values.password) {
    errors.password = 'يرجى إدخال كلمة المرور.';
  } else if (values.password.length < 6) {
    errors.password = 'كلمة المرور قصيرة جداً (6 أحرف على الأقل).';
  }
  return errors;
}

export function validateRegister(values) {
  const errors = {};
  if (!values.fullName?.trim()) {
    errors.fullName = 'يرجى إدخال الاسم الكامل.';
  }
  if (!values.email?.trim()) {
    errors.email = 'يرجى إدخال البريد الإلكتروني.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'يرجى إدخال بريد إلكتروني صحيح.';
  }
  if (!values.phone?.trim()) {
    errors.phone = 'يرجى إدخال رقم الهاتف.';
  } else if (!/^[0-9+\s()-]{8,20}$/.test(values.phone.trim())) {
    errors.phone = 'يرجى إدخال رقم هاتف صحيح.';
  }
  if (!values.password) {
    errors.password = 'يرجى إدخال كلمة المرور.';
  } else if (values.password.length < 8) {
    errors.password = 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.';
  }
  if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'كلمتا المرور غير متطابقتين.';
  }
  if (!values.acceptTerms) {
    errors.acceptTerms = 'يرجى الموافقة على الشروط والأحكام للمتابعة.';
  }
  return errors;
}

export function validateForgotPassword(values) {
  const errors = {};
  if (!values.email?.trim()) {
    errors.email = 'يرجى إدخال البريد الإلكتروني.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'يرجى إدخال بريد إلكتروني صحيح.';
  }
  return errors;
}

export function validateCheckout(values) {
  const errors = {};
  if (!values.fullName?.trim()) {
    errors.fullName = 'يرجى إدخال الاسم الكامل.';
  } else if (values.fullName.trim().length < 4) {
    errors.fullName = 'يرجى إدخال الاسم الكامل بشكل صحيح.';
  }
  if (!values.phone?.trim()) {
    errors.phone = 'يرجى إدخال رقم الهاتف.';
  } else if (!/^[0-9+\s()-]{9,20}$/.test(values.phone.trim())) {
    errors.phone = 'يرجى إدخال رقم هاتف مغربي صحيح.';
  }
  if (!values.city?.trim()) {
    errors.city = 'يرجى اختيار أو إدخال المدينة.';
  }
  if (!values.address?.trim()) {
    errors.address = 'يرجى إدخال العنوان بالتفصيل.';
  } else if (values.address.trim().length < 8) {
    errors.address = 'يرجى تفصيل العنوان أكثر (الحي، الشارع، رقم المنزل).';
  }
  return errors;
}
