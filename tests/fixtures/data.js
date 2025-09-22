export const usuarios = {
  valido: { username: 'standard_user', password: 'secret_sauce' },
  bloqueado: { username: 'locked_out_user', password: 'secret_sauce' },
  invalido: { username: 'invalid_user', password: 'wrong_pass' }
};

export const checkout = {
  valido: { firstName: 'nametest', lastName: 'lastnameteste', postalCode: '38400-000' },
  semPrimeiroNome: { firstName: '', lastName: 'lastnameteste', postalCode: '38400-000' },
  semUltimoNome: { firstName: 'nametest', lastName: '', postalCode: '38400-000' },
  semPostal: { firstName: 'nametest', lastName: 'lastnameteste', postalCode: '' }
};
