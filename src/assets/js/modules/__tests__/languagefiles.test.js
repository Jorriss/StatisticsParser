import { describe, it, expect } from 'vitest'
import langEn from '../../../../public/data/languagetext-en.json'
import langEs from '../../../../public/data/languagetext-es.json'
import langIt from '../../../../public/data/languagetext-it.json'
import langPtBr from '../../../../public/data/languagetext-pt-br.json'

const otherLanguages = { es: langEs, it: langIt, 'pt-br': langPtBr }

describe('Language files', () => {
    Object.entries(otherLanguages).forEach(([code, lang]) => {
        it(`should have the same keys as English in ${code}`, () => {
            expect(Object.keys(lang).sort()).toEqual(Object.keys(langEn).sort())
        })
    })
})
