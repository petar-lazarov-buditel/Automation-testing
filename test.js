// test/mathEnforcer.bdd.test.js
const { expect } = require('chai');
const mathEnforcer = require('./program.js');

describe('mathEnforcer', function() {
  describe('addFive', function() {
    it('should return undefined if input is not a number', function() {
      expect(mathEnforcer.addFive('5')).to.be.undefined;
      expect(mathEnforcer.addFive(null)).to.be.undefined;
    });

    it('should add 5 to a positive number', function() {
      expect(mathEnforcer.addFive(10)).to.equal(15);
    });

    it('should add 5 to a negative number', function() {
      expect(mathEnforcer.addFive(-3)).to.equal(2);
    });

    it('should work with floating point numbers', function() {
      expect(mathEnforcer.addFive(2.5)).to.be.closeTo(7.5, 0.01);
    });
  });

  describe('subtractTen', function() {
    it('should return undefined if input is not a number', function() {
      expect(mathEnforcer.subtractTen('10')).to.be.undefined;
    });

    it('should subtract 10 from a positive number', function() {
      expect(mathEnforcer.subtractTen(20)).to.equal(10);
    });

    it('should subtract 10 from a negative number', function() {
      expect(mathEnforcer.subtractTen(-5)).to.equal(-15);
    });

    it('should work with floating point numbers', function() {
      expect(mathEnforcer.subtractTen(10.5)).to.be.closeTo(0.5, 0.01);
    });
  });

  describe('sum', function() {
    it('should return undefined if any parameter is not a number', function() {
      expect(mathEnforcer.sum('5', 5)).to.be.undefined;
      expect(mathEnforcer.sum(5, '5')).to.be.undefined;
    });

    it('should return correct sum for two positive numbers', function() {
      expect(mathEnforcer.sum(5, 10)).to.equal(15);
    });

    it('should return correct sum for negative numbers', function() {
      expect(mathEnforcer.sum(-5, -10)).to.equal(-15);
    });

    it('should work with floating point numbers', function() {
      expect(mathEnforcer.sum(2.5, 3.5)).to.be.closeTo(6, 0.01);
    });
  });
});
