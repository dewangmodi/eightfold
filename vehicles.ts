import { Vehicle } from "./Vehicle.ts";

export class Motorcycle extends Vehicle {
    getSize() {
        return "S";
    }
}

export class Car extends Vehicle {
    getSize() {
        return "M";
    }
}

export class Bus extends Vehicle {
    getSize() {
        return "L";
    }
}
