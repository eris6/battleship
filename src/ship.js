const Ship = (_length) => {
    const length = _length;
    let shipHits = 0;

    const hit = () => {
        if (isSunk()) {
            return;
        }
        else {
            shipHits++;
        }        
    }

    const isSunk = () => {
        return (shipHits === length);
    }


    return {
        length: length,
        get shipHits() {
            return shipHits;
        },
        hit,
        isSunk,
    }
}


module.exports = Ship;

