const { describe, it } = require('node:test');
const assert = require('node:assert');
const energyCtrl = require('../controllers/energyController');

describe('energyController exports', () => {
  it('exports all required handler functions', () => {
    assert.strictEqual(typeof energyCtrl.createEnergy, 'function');
    assert.strictEqual(typeof energyCtrl.getEnergyByUser, 'function');
    assert.strictEqual(typeof energyCtrl.updateEnergy, 'function');
    assert.strictEqual(typeof energyCtrl.deleteEnergy, 'function');
  });
});
