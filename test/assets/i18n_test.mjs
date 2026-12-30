import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
const source = readFileSync(new URL('../../assets/js/i18n.js', import.meta.url), 'utf8')
const {decimal} = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`)

test('a decimal takes the mark of the page language, like the server writes it', () => {
  globalThis.document = {documentElement: {lang: 'en'}}
  assert.equal(decimal(1.1, 2), '1.10')
  globalThis.document.documentElement.lang = 'pt-BR'
  assert.equal(decimal(1.1, 2), '1,10')
})
