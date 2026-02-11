# Multi-Level Car Park Management System

**Duration:** 45-60 minutes

## Problem Statement

Design and implement a multi-level car park management system that can handle parking and retrieval of different types of vehicles across multiple floors. The system should efficiently manage space allocation, track vehicle information, and provide real-time availability updates.

## High-Level Requirements

### Functional Requirements

1. **Vehicle Management**  
- Support different vehicle types: Motorcycle, Car, Bus  
- Each vehicle has a unique license plate number  
- Track entry and exit times for billing purposes  
2. **Multi-Level Parking Structure**  
- Support multiple floors (configurable)  
- Each floor has different types of parking spots  
- Different spot sizes: Small (Motorcycle), Medium (Car), Large (Bus)  
3. **Parking Operations**  
- Park a vehicle in the most suitable available spot  
- Retrieve a vehicle using license plate number  
- Display current parking status and availability  
4. **Spot Allocation Strategy**  
- Motorcycles can park in any spot size  
- Cars can park in Medium or Large spots  
- Buses can only park in Large spots  
- Prefer smaller spots when multiple options available  
5. **Real-time Information**  
- Show available spots by type and floor  
- Display total capacity and current occupancy  
- Track parking duration for each vehicle

### Non-Functional Requirements

1. **Performance**  
- Parking/retrieval operations should complete in O(1) or O(log n) time  
- System should handle up to 1000 concurrent parking operations  
- Support up to 10 floors with 100 spots per floor  
2. **Scalability**  
- Easy to add new floors or modify spot configurations  
- Support for future vehicle types without major code changes  
3. **Data Consistency**  
- Thread-safe operations for concurrent access  
- Accurate real-time availability tracking

## Detailed Requirements & Constraints

### Vehicle Types and Spot Sizes

```

Vehicle Type | Spot Requirements | Can Use Spots

Motorcycle | Small (1x1) | Small, Medium, Large

Car | Medium (1x2) | Medium, Large

Bus | Large (1x3) | Large only

```

### Parking Structure

- Each floor has a configurable number of spots of each type  
    
- Spots are numbered sequentially within each floor  
    
- Floor numbering starts from 0 (Ground floor)  
    
- Each spot has a unique identifier: `Floor-SpotType-SpotNumber` (e.g., "2-M-15")

### Business Logic

1. **Spot Assignment Priority:**  
     
- Always prefer the smallest suitable spot  
    
- Within the same spot type, prefer lower floors  
    
- Within the same floor, prefer lower spot numbers  
    
2. **Parking Restrictions:**  
     
- One vehicle per spot maximum  
    
- Vehicle cannot park if no suitable spots available  
    
- Cannot retrieve a vehicle that's not parked  
    
3. **Billing Information:**  
     
- Track entry time for each parked vehicle  
    
- Calculate parking duration on exit  
    
- Different hourly rates by vehicle type

## Expected Deliverables

### 1\. Core Classes and Interfaces

Design and implement the following key components:

#### Vehicle Hierarchy

```java

// Expected class structure (adapt to your preferred language)

abstract class Vehicle {

String licensePlate;

VehicleType type;

LocalDateTime entryTime;

// Add necessary methods

}

```

#### Parking Infrastructure

```java

class ParkingSpot {

String spotId;

SpotType type;

boolean isOccupied;

Vehicle parkedVehicle;

// Add necessary methods

}

  

class ParkingFloor {

int floorNumber;

Map<SpotType, List<ParkingSpot>> spotsByType;

// Add necessary methods

}

  

class ParkingLot {

List<ParkingFloor> floors;

Map<String, ParkingSpot> vehicleToSpotMap;

// Add necessary methods

}

```

### 2\. Key Operations Implementation

Implement these core methods with optimal time complexity:

```java

// Main operations - implement these efficiently

public class ParkingLotManager {

public ParkingTicket parkVehicle(Vehicle vehicle);

public Vehicle retrieveVehicle(String licensePlate);

public boolean isSpotAvailable(VehicleType vehicleType);

public ParkingStatus getCurrentStatus();

public List<ParkingSpot> getAvailableSpots(VehicleType vehicleType);

}

```

### 3\. Data Structures and Algorithms

Choose appropriate data structures for:

- Fast spot lookup by vehicle license plate  
    
- Efficient available spot finding  
    
- Quick capacity tracking by floor and spot type  
    
- Thread-safe concurrent operations

### 4\. Design Patterns Implementation

Demonstrate use of relevant design patterns:

- **Strategy Pattern:** For different spot allocation strategies  
    
- **Factory Pattern:** For creating different vehicle types  
    
- **Observer Pattern:** For real-time status updates (bonus)  
    
- **Singleton Pattern:** For ParkingLotManager (if appropriate)

## Sample API Usage

```java

// Initialize parking lot

ParkingLotManager manager = new ParkingLotManager();

manager.addFloor(0, 50, 30, 10); // Floor 0: 50 small, 30 medium, 10 large spots

manager.addFloor(1, 40, 30, 10); // Floor 1: 40 small, 30 medium, 10 large spots

  

// Park vehicles

Vehicle motorcycle = new Motorcycle("ABC-123");

ParkingTicket ticket1 = manager.parkVehicle(motorcycle);

  

Vehicle car = new Car("XYZ-789");

ParkingTicket ticket2 = manager.parkVehicle(car);

  

// Check availability

boolean canParkBus = manager.isSpotAvailable(VehicleType.BUS);

ParkingStatus status = manager.getCurrentStatus();

  

// Retrieve vehicle

Vehicle retrievedCar = manager.retrieveVehicle("XYZ-789");

double parkingFee = calculateFee(retrievedCar);

```

## Evaluation Criteria

### Code Quality (30%)

- Clean, readable, and well-structured code  
    
- Proper error handling and validation  
    
- Appropriate use of access modifiers and encapsulation  
    
- Following SOLID principles

### Algorithm Efficiency (25%)

- Optimal time complexity for core operations  
    
- Efficient data structure choices  
    
- Space complexity considerations  
    
- Handling of edge cases

### Object-Oriented Design (25%)

- Proper inheritance and polymorphism usage  
    
- Well-designed interfaces and abstractions  
    
- Appropriate use of design patterns  
    
- Extensible design for future requirements

### Problem-Solving Approach (20%)

- Understanding of requirements and constraints  
    
- Logical breakdown of the problem  
    
- Handling of concurrency issues  
    
- Consideration of real-world scenarios

## Advanced Features (Bonus Points)

Implement any of these for additional credit:

1. **Dynamic Pricing**  
     
- Time-based pricing (peak hours, weekends)  
    
- Vehicle type-based pricing tiers  
    
- Discount system for regular customers  
    
2. **Advanced Spot Allocation**  
     
- Reserve spots for premium customers  
    
- Implement spot allocation optimization algorithms  
    
- Handle spot blocking for maintenance  
    
3. **Real-time Monitoring**  
     
- Event-driven architecture for status updates  
    
- Integration with external monitoring systems  
    
- Historical analytics and reporting  
    
4. **Concurrent Access**  
     
- Implement proper thread safety  
    
- Handle race conditions in spot allocation  
    
- Support for distributed system scenarios

## Constraints and Assumptions

1. **System Constraints:**  
     
- Maximum 10 floors per parking lot  
    
- Maximum 500 spots per floor  
    
- License plates are unique and valid  
    
- System operates during business hours (6 AM \- 12 AM)  
    
2. **Technical Assumptions:**  
     
- In-memory storage is acceptable (no database required)  
    
- No payment processing implementation needed  
    
- No user authentication/authorization required  
    
- Single parking lot instance (no multi-location support)  
    
3. **Business Assumptions:**  
     
- Vehicles cannot change spots once parked  
    
- No reservation system required  
    
- No valet parking service  
    
- All vehicles exit the same day they enter

## Submission Guidelines

1. **Code Implementation:**  
     
- Choose any object-oriented language (Java, C++, Python, etc.)  
    
- Focus on clean, production-ready code  
    
- Include comprehensive error handling  
    
2. **Documentation:**  
     
- Brief explanation of design decisions  
    
- Time and space complexity analysis  
    
- Instructions for testing your implementation  
    
3. **Testing:**  
     
- Provide sample test cases covering main scenarios  
    
- Include edge cases and error conditions  
    
- Demonstrate the system with realistic data

## Discussion Points

Be prepared to discuss:

1. **Scalability:** How would you modify the design for 100+ floors?  
     
2. **Persistence:** How would you add database integration?  
     
3. **Concurrency:** How would you handle high-frequency concurrent operations?  
     
4. **Monitoring:** What metrics would you track for system health?  
     
5. **Extensions:** How would you add features like spot reservations or valet parking?

---

**Time Management Tip:** Spend \~15 minutes on design discussion, \~30 minutes on core implementation, and \~10 minutes on testing and edge cases.

