import { describe, it, expect, beforeEach } from 'vitest';
import { displayParsedData } from '../displaystats.js';
import { parseData } from '../parser.js';
import langEn from '../../../../public/data/languagetext-en.json';

// Uses the real DataTables library, which writes cell values with innerHTML
describe('displayParsedData HTML escaping', () => {
    beforeEach(() => {
        document.body.innerHTML = '<div id="result"></div>';
    });

    function render(tableName, mode) {
        const line = `Table '${tableName}'. Scan count 1, logical reads 2, physical reads 0, read-ahead reads 0, lob logical reads 0, lob physical reads 0, lob read-ahead reads 0.`;
        displayParsedData(parseData(line, langEn), false, langEn, mode);
    }

    function tableCells() {
        return [...document.querySelectorAll('#result tbody td.statsio-column')]
            .filter(td => td.cellIndex === 0 || td.cellIndex === 1);
    }

    it('should show HTML in a table name as text, not as elements', () => {
        const name = '<img src=x id=injected onerror="alert(1)">';
        render(name);

        expect(document.querySelectorAll('#result img').length).toBe(0);
        expect(document.querySelector('#injected')).toBeNull();
        expect(tableCells().map(td => td.textContent)).toContain(name);
    });

    it('should show ampersands and quotes in table names unchanged', () => {
        const name = 'Sales&Returns "2025"';
        render(name);

        expect(tableCells().map(td => td.textContent)).toContain(name);
    });

    it('should escape formatted temp table names too', () => {
        const name = `#<b>Temp</b>${'_'.repeat(108)}0000000E8D92`;

        render(name);
        expect(document.querySelectorAll('#result b').length).toBe(0);
        expect(tableCells().map(td => td.textContent)).toContain('#<b>Temp</b>');

        document.body.innerHTML = '<div id="result"></div>';
        render(name, 'shorten');
        expect(document.querySelectorAll('#result b').length).toBe(0);
        expect(tableCells().map(td => td.textContent)).toContain('#<b>Temp</b>__…__0000000E8D92');
    });
});
