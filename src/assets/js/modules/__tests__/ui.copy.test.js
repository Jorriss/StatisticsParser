import { describe, it, expect, beforeEach } from 'vitest';
import { getCopyTarget, restoreCopyTarget, updateTempTableNameChecks } from '../ui.js';
import { displayParsedData } from '../displaystats.js';
import { parseData } from '../parser.js';
import langEn from '../../../../public/data/languagetext-en.json';

const padding = '_'.repeat(108);
const dealers = `#Dealers${padding}0000000E8D92`;

function render(mode) {
    const line = name => `Table '${name}'. Scan count 1, logical reads 2, physical reads 0, read-ahead reads 0, lob logical reads 0, lob physical reads 0, lob read-ahead reads 0.`;
    const input = [line(dealers), line('Worktable')].join('\n');
    displayParsedData(parseData(input, langEn), false, langEn, mode);
}

function resultText() {
    return document.getElementById('result').textContent;
}

describe('Copy Result with formatted temp table names', () => {
    beforeEach(() => {
        document.body.innerHTML = '<div id="result"></div>';
    });

    it('should copy the full names while the display shows the query names', () => {
        render('queryName');
        expect(resultText()).not.toContain(dealers);

        const target = getCopyTarget();
        expect(target).toBe(document.getElementById('result'));
        // The IO table and the totals table both contain the temp table
        expect(resultText().split(dealers).length - 1).toBe(2);

        restoreCopyTarget();
        expect(resultText()).not.toContain(dealers);
        expect(resultText()).toContain('#Dealers');
    });

    it('should copy the full names when names are shortened', () => {
        render('shorten');
        expect(resultText()).toContain('#Dealers__…__0000000E8D92');

        getCopyTarget();
        expect(resultText()).toContain(dealers);
        expect(resultText()).not.toContain('__…__');

        restoreCopyTarget();
        expect(resultText()).toContain('#Dealers__…__0000000E8D92');
    });

    it('should leave unchanged names alone', () => {
        render('doNotChange');
        const before = resultText();

        getCopyTarget();
        expect(resultText()).toBe(before);
        restoreCopyTarget();
        expect(resultText()).toBe(before);
    });

    it('should be safe to call restore without a copy', () => {
        render('queryName');
        const before = resultText();
        restoreCopyTarget();
        expect(resultText()).toBe(before);
    });
});

describe('updateTempTableNameChecks', () => {
    it('should show the checkmark only for the selected option', () => {
        document.body.innerHTML = ['queryName', 'shorten', 'doNotChange']
            .map(mode => `<a data-temp-table-names="${mode}"><span class="bi bi-check" style="display:none"></span></a>`)
            .join('');

        updateTempTableNameChecks('shorten');

        const visible = [...document.querySelectorAll('[data-temp-table-names]')]
            .filter(item => item.querySelector('.bi-check').style.display !== 'none')
            .map(item => item.dataset.tempTableNames);
        expect(visible).toEqual(['shorten']);
    });
});
