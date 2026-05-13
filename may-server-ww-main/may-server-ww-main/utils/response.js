

export const success = (res, data, message = "Success", code = 200) => {
  return res.status(code).json({
    success: true,
    message,
    data,
  });
};

export const error = (res, message = "Something went wrong", code = 500) => {
  return res.status(code).json({
    success: false,
    message,
  });
};