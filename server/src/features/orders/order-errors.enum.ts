export enum OrderError {
  ALREADY_TAKEN = 'Замовлення вже взято',
  NOT_TAKEN = 'Замовлення не взято',
  ALREADY_EXECUTED = 'Замовлення вже виконано',
  ALREADY_COMPLETED = 'Замовлення вже завершено',
  NOT_CUSTOMER = 'Ви не замовник замовлення',
  NOT_COURIER = "Ви не кур'єр замовлення",
  NOT_FOUND = 'Не вдалося знайти замовлення',
  CREATE_FAILED = 'Не вдалося створити замовлення',
  EDIT_FAILED = 'Не вдалося редагувати замовлення',
  DELETE_FAILED = 'Не вдалося видалити замовлення',
  TAKE_FAILED = 'Не вдалося взяти замовлення',
  CANCEL_FAILED = 'Не вдалося скасувати замовлення',
}
