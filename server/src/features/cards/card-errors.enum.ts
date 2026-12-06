export enum CardError {
  USER_ALREADY_IN = 'Користувач вже в карті',
  USER_NOT_IN = 'Користувач не в карті',
  USER_IS_OWNER = 'Користувач є власником карти',
  NOT_OWNER = 'Ви не власник карти',
  NOT_FOUND = 'Не вдалося знайти карту',
  CREATE_FAILED = 'Не вдалося створити карту',
  EDIT_FAILED = 'Не вдалося редагувати карту',
  ADD_USER_FAILED = 'Не вдалося додати користувача',
  REMOVE_USER_FAILED = 'Не вдалося прибрати користувача',
}
