'use strict'

/**
 * Funcionalidades que a app declara suportar no header X-App-Capabilities (ex.: "wipay").
 * As versões antigas das apps não enviam o header: continuam sem a WiPay, que não sabem pagar.
 */
function appSupports (request, capability) {
  if (!request || typeof request.header !== 'function') return false
  const raw = String(request.header('x-app-capabilities') || '')
  return raw.split(',').map((s) => s.trim().toLowerCase()).includes(String(capability).toLowerCase())
}

function isWipay (paymentMethod) {
  return String((paymentMethod && paymentMethod.name) || '').toLowerCase() === 'wipay'
}

module.exports = { appSupports, isWipay }
