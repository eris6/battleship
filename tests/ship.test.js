const Ship = require(`../src/ship`);

describe(`Ship tests`, () => {
    let newShip;

    beforeAll(() => {
        newShip = Ship(3);
    })

    test('If new ship is sunk', () => {
        expect(newShip.isSunk()).toBe(false);
    })

    test('Get ship length', () => {
        expect(newShip.length).toBe(3);
    });
    
    test('Get number of ship hits', () => {
        expect(newShip.shipHits).toBe(0);
    });

    test('Hit a ship', () => {
        newShip.hit();
        newShip.hit();
        expect(newShip.shipHits).toBe(2);
    });

    test('Hit a ship more than its length', () => {
        newShip.hit();
        newShip.hit();
        newShip.hit();
        expect(newShip.shipHits).toBe(3);
    });

    test('If new ship is sunk after damage', () => {
        expect(newShip.isSunk()).toBe(true);
    })
})






