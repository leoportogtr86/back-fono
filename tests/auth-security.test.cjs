const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');
const { randomBytes } = require('node:crypto');
const { requireJwtSecret, signAuthToken, verifyAuthToken, publicFonoSelect, toPublicFono, isOwnAccount } = require('../src/security/auth.ts');

test('sem segredo forte, assinatura falha de forma fechada', () => {
  delete process.env.JWT_SECRET;
  assert.throws(requireJwtSecret);
  process.env.JWT_SECRET = 'curto';
  assert.throws(() => signAuthToken({ id: 1, email: 'teste@example.test' }));
  process.env.JWT_SECRET = randomBytes(32).toString('hex');
});

test('token válido tem identidade estrita; segredo diferente, payload sem ID e algoritmo diferente são rejeitados', () => {
  process.env.JWT_SECRET = randomBytes(32).toString('hex');
  const user = { id: 1, email: 'teste@example.test' };
  assert.deepEqual(verifyAuthToken(signAuthToken(user)), user);
  assert.throws(() => verifyAuthToken(jwt.sign(user, randomBytes(32), { algorithm: 'HS256' })));
  assert.throws(() => verifyAuthToken(jwt.sign({ email: user.email }, process.env.JWT_SECRET)));
  assert.throws(() => verifyAuthToken(jwt.sign(user, process.env.JWT_SECRET, { algorithm: 'HS384' })));
});

test('projeção de usuário nunca inclui senha ou hash', () => {
  const user = { id: 1, nome: 'Teste', email: 'teste@example.test', senha: 'ficticio', data_criacao: new Date(0) };
  assert.equal('senha' in toPublicFono(user), false);
  assert.equal('senha' in publicFonoSelect, false);
});

test('conta alheia, id inválido e usuário ausente são rejeitados', () => {
  const user = { id: 1, email: 'teste@example.test' };
  assert.equal(isOwnAccount(user, '1'), true);
  assert.equal(isOwnAccount(user, '2'), false);
  assert.equal(isOwnAccount(user, '1e0'), false);
  assert.equal(isOwnAccount(undefined, '1'), false);
});

test('middlewares bloqueiam conta alheia antes de qualquer consulta e exigem Bearer', () => {
  const { verifyTokenHandler, requireOwnFonoaudiologo } = require('../src/middlewares/authMiddleware.ts');
  process.env.JWT_SECRET = randomBytes(32).toString('hex');
  const user = { id: 1, email: 'teste@example.test' };
  const response = { statusCode: 200, status(code) { this.statusCode = code; return this; }, json() { return this; } };
  let next = 0;
  const request = { headers: { authorization: 'Bearer ' + signAuthToken(user) }, params: { id: '2' } };
  verifyTokenHandler(request, response, () => next++);
  assert.deepEqual(request.user, user);
  requireOwnFonoaudiologo(request, response, () => next++);
  assert.equal(response.statusCode, 404);
  assert.equal(next, 1);
  request.params.id = '1';
  requireOwnFonoaudiologo(request, response, () => next++);
  assert.equal(next, 2);
  verifyTokenHandler({ headers: { authorization: 'Basic ' + signAuthToken(user) } }, response, () => next++);
  assert.equal(response.statusCode, 401);
  assert.equal(next, 2);
});
