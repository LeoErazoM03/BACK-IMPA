export const success = (res, data, message = "OK") => {
  return res.json({
    ok: true,
    message,
    data,
  });
};

export const error = (res, message, status = 400) => {
  return res.status(status).json({
    ok: false,
    message,
  });
};
