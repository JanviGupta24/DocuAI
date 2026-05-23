export const successResponse = (data: any) => ({ success: true, data });

export const errorResponse = (code: string, message: string, fields?: any) => ({
  success: false,
  error: { code, message, ...(fields && { fields }) },
});


