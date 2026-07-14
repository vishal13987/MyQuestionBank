import { Flashcard } from '../types';

export const FLASHCARDS: Flashcard[] = [
  // --- 1. EXISTING SYLLABUS QUESTIONS ---
  {
    id: 'questpond-mvc-definition',
    category: 'ASP.NET Technology',
    difficulty: 'Junior',
    question: 'What is MVC (Model-View-Controller) and how does it work?',
    answer: 'MVC is an architectural design pattern that divides an application into three main components:\n\n• Controller (The Brain): Intercepts the incoming HTTP request first, executes business rules, and selects which view to render.\n• Model (The Data): Contains the business logic, state, and database information. It is independent of the UI.\n• View (The UI): A template that displays the data received from the Controller and renders the final HTML to the user.',
    detailedExplanation: `In Questpond's video series, Shivprasad Koirala explains the MVC request-response pattern using a famous restaurant analogy:

1. **The Customer (User)**: Initiates an HTTP request by typing a URL in the browser (similar to a restaurant customer placing an order).
2. **The Waiter (Controller)**: Acts as the entry point. The Controller intercepts the request, interprets the user action, and delegates the work.
3. **The Chef (Model)**: Receives the delegated task. The Model queries the database, processes business calculations, and returns the raw data.
4. **The Plate (View)**: The Controller takes the raw data from the Model, places it into a presentation template (View), and serves the completed HTML response back to the user.

Key design takeaway: The View and the Model are decoupled. The Controller coordinates everything.`,
    codeSnippet: `// ASP.NET Core Action Method illustrating Controller-Model-View interaction
public class CustomerController : Controller
{
    // GET: /Customer/Details/42
    public IActionResult Details(int id)
    {
        // 1. Controller interacts with the Model layer to fetch data
        Customer model = CustomerDb.GetById(id);
        
        if (model == null)
        {
            return NotFound(); // Returns 404 HTTP status
        }
        
        // 2. Controller passes the Model to the View to be rendered as HTML
        return View(model); 
    }
}`,
    diagram: `[User Request] ─────────(1) URL Call ─────────> [Controller]
       ▲                                             │
       │                                        (2) Get/Set Data
  (4) HTML Rendered                                  ▼
       │                                         [Model]
       └─────────── (3) Pass Model to View ──>   (Data & Logic)`,
    tags: ['MVC', 'Architecture', 'Controller', 'Model', 'View', 'Questpond', 'Basics']
  },
  {
    id: 'questpond-mvc-benefits',
    category: 'ASP.NET Technology',
    difficulty: 'Mid',
    question: 'What are the benefits of using ASP.NET MVC over ASP.NET Web Forms?',
    answer: 'ASP.NET MVC resolves the core issues of legacy Web Forms by introducing:\n\n• No ViewState: MVC is stateless, eliminating the heavy, hidden ViewState payload and drastically reducing page weights.\n• High Testability: Controllers are simple C# classes decoupled from physical page templates, making unit testing extremely easy.\n• Absolute HTML Control: MVC allows 100% control over CSS, IDs, and HTML syntax, unlike Web Forms which generated messy, unpredictable markup.\n• Separation of Concerns: Clear isolation of UI, logic, and data enables developers and designers to work in parallel without conflicts.',
    detailedExplanation: `Questpond highlights that Web Forms tried to simulate Windows Desktop applications over the stateless HTTP protocol using post-backs and a heavy viewstate. This caused significant page overhead and made SEO optimization difficult.

By adopting MVC, Microsoft aligned ASP.NET with open web standards:
- **Zero ViewState overhead**: High performance over slow mobile networks.
- **Easy Unit Testing**: Web Forms code was trapped inside page events like \`Page_Load\` which required IIS server contexts to run. MVC Actions return simple \`ActionResult\` types that are verified easily with standard testing tools (MSTest, NUnit, xUnit).
- **Modern Frontend Friendly**: Predictable client element IDs (e.g., \`id="Email"\` instead of Web Forms' auto-generated \`ctl00_Content_txtEmail\`) make it effortless to write modern CSS and target elements with Javascript/jQuery/React.`,
    codeSnippet: `<!-- ASP.NET Web Forms (Generated complex, unpredictable element IDs) -->
<asp:TextBox ID="txtEmail" runat="server" CssClass="form-input" />

<!-- ASP.NET MVC (100% clean, predictable HTML under full developer control) -->
<input type="email" id="Email" name="Email" class="form-input" value="@Model.Email" />`,
    diagram: `[Web Forms]  ──> [Heavy Page Lifecycle] ──> [Encrypted ViewState Payload] ──> [Slow Page]
  
[ASP.NET MVC] ──> [Decoupled Action]    ──> [Standard HTML / CSS Only]    ──> [Fast Page]`,
    tags: ['Web Forms', 'ViewState', 'Unit Testing', 'Performance', 'Separation of Concerns', 'Questpond']
  },
  {
    id: 'questpond-mvc-routing',
    category: 'ASP.NET Technology',
    difficulty: 'Junior',
    question: 'What is Routing in ASP.NET MVC and how does it work?',
    answer: 'Routing is a pattern-matching system that maps incoming browser URLs to specific Controller Action methods. It decouples the public-facing URL from the physical file directory structure on the server. Instead of querying a file on disk (like Details.aspx), URLs are parsed into route parameters that specify which code method to run.',
    detailedExplanation: `In Questpond's lessons, routing is shown as the front-gate security of an MVC application:

1. **Request Interception**: The client makes a call. The request is intercepted by the \`UrlRoutingModule\`.
2. **Scanning RouteTable**: The routing module scans registered routing rules (configured during startup in \`Program.cs\` or \`RouteConfig.cs\`).
3. **Parameter Extraction**: When a pattern match is found, the routing engine parses segments of the URL into route values. For example, in the URL \`/Customer/Edit/10\`:
   - \`controller\` = "Customer"
   - \`action\`     = "Edit"
   - \`id\`         = "10"
4. **Execution**: The request is passed to \`MvcHandler\`, which creates the controller instance and calls the action method with the parsed parameters.`,
    codeSnippet: `// Routing configuration in modern ASP.NET Core (Program.cs)
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllersWithViews();

var app = builder.Build();

// Standard default route pattern matching: {controller}/{action}/{id?}
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();`,
    diagram: `[Browser Request: /Customer/Edit/5] 
               │
               ▼
      [UrlRoutingModule] ─── (Parses pattern) ───> [RouteTable]
                                                         │
                                                  (Matches Route)
                                                         ▼
                                                [CustomerController]
                                                └── Method: Edit(id=5)`,
    tags: ['Routing', 'UrlRoutingModule', 'RouteTable', 'URL Mapping', 'Questpond']
  },
  {
    id: 'questpond-mvc-vs-3tier',
    category: 'ASP.NET Technology',
    difficulty: 'Mid',
    question: 'Is MVC different from a Three-Layered (Three-Tier) Architecture?',
    answer: 'Yes, they are completely different but complementary concepts:\n\n• MVC is a Presentation Pattern: It organizes the codebase within the UI layer (Model, View, Controller) and is concerned purely with user interactions and rendering HTML.\n• 3-Layered is a System Architecture: It divides the entire enterprise application from top to bottom into three physical or logical tiers: Presentation Layer (UI), Business Logic Layer (BLL), and Data Access Layer (DAL).',
    detailedExplanation: `A major trap that Shivprasad Koirala warns about in the Questpond series is mapping Model to DAL, Controller to BLL, and View to UI. This is a severe architectural misunderstanding!

In a professional system, the entire MVC pattern lives inside the **Presentation Layer** (UI Tier):
1. **The MVC Controller**: Receives the user action but does *not* contain database or core business rules. It simply validates request inputs and calls a separate class library in the **Business Logic Layer (BLL)**.
2. **The Business Logic Layer (BLL)**: Evaluates complex enterprise rules, validations, and workflows. It calls the **Data Access Layer (DAL)**.
3. **The Data Access Layer (DAL)**: Focuses strictly on database operations (SQL queries, stored procedures, or Entity Framework DB calls).
4. **The MVC Model**: Serves as a data transfer contract (or ViewModel) carrying structured data back to the View for clean UI display.`,
    codeSnippet: `// --- 1. Presentation Layer (ASP.NET MVC Controller) ---
public class OrderController : Controller
{
    private readonly OrderBLL _orderBll = new OrderBLL();

    public IActionResult CheckOut(OrderViewModel vm)
    {
        // Controller delegates business validation and DB saving to the BLL
        bool isSuccess = _orderBll.PlaceOrder(vm.CustomerId, vm.CartItems);
        
        return View(isSuccess ? "Success" : "Failure");
    }
}

// --- 2. Business Logic Layer (BLL - Decoupled Class Library) ---
public class OrderBLL
{
    private readonly OrderDAL _orderDal = new OrderDAL();

    public bool PlaceOrder(int customerId, List<Item> items)
    {
        // Business Rule: Check customer credit limits, calculate tax rates
        if (items.Count == 0) return false;
        
        // Execute database save via DAL
        _orderDal.SaveToDatabase(customerId, items);
        return true;
    }
}

// --- 3. Data Access Layer (DAL - Decoupled DB Library) ---
public class OrderDAL
{
    public void SaveToDatabase(int customerId, List<Item> items)
    {
        // Raw SQL, Dapper, or Entity Framework code to save data in DB
        using (var db = new MyDbContext())
        {
            db.Orders.Add(new Order { CustomerId = customerId, Items = items });
            db.SaveChanges();
        }
    }
}`,
    diagram: `┌────────────────────────────────────────────────────────┐
│               PRESENTATION LAYER (MVC UI)              │
│       [View] <───────── [Controller] ───────── [Model]  │
└───────────────────────────┬────────────────────────────┘
                            │ Calls BLL Method
                            ▼
┌────────────────────────────────────────────────────────┐
│               BUSINESS LOGIC LAYER (BLL)               │
│        Applies business rules, taxes, credit limits     │
└───────────────────────────┬────────────────────────────┘
                            │ Calls DAL Method
                            ▼
┌────────────────────────────────────────────────────────┐
│                 DATA ACCESS LAYER (DAL)                │
│         Talks to database using EF Core / SQL          │
└───────────────────────────┬────────────────────────────┘
                            ▼
                    [Database Engine]`,
    tags: ['Architecture', '3-Tier', 'BLL', 'DAL', 'Design Patterns', 'Questpond']
  },
  {
    id: 'codedecode-partial-failures',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'How do you handle partial failures in microservices?',
    answer: 'To prevent cascading failures when a downstream service is down, you should apply these resilience patterns:\n\n• Retry Pattern: Automatically retry transient failures after brief delays.\n• Circuit Breaker Pattern: Monitor failure rates; trip the circuit (stop calling the service) if failures cross a threshold, returning fallback data.\n• Saga Pattern (Compensation): If a transaction fails midway, run custom "compensating" transactions to rollback prior steps.\n• Rate Limiting: Limit incoming traffic to protect struggling downstream services.',
    detailedExplanation: `In an e-commerce ecosystem, an "Order" transaction requires calling Order Service, Payment Service, and Inventory Service. Because each has its own independent database, standard database rollbacks (\`@Transactional\`) are impossible across network boundaries.

1. **The Core Issue**: If Payment Service succeeds but Inventory Service fails, we are in an inconsistent state (payment taken, but no inventory reserved).
2. **Circuit Breakers (e.g., Resilience4j / Hystrix)**:
   - Monitor the failure rate of outgoing HTTP/gRPC calls to downstream services.
   - If failures exceed a set threshold (e.g., 50% of the last 100 requests fail), the breaker trips into **OPEN** state.
   - In **OPEN** state, calls fail-fast immediately without hitting the network, returning a predefined, safe fallback response (e.g., cached inventory or a temporary message).
   - This prevents threading exhaustion (which occurs when multiple threads hang waiting for a timed-out service, eventually bringing down the caller).
3. **Saga Compensations**: A Saga defines a sequence of local transactions. When step 3 (Inventory) fails, the Saga Orchestrator or the choreography flow executes step 2's *compensating transaction* (e.g., initiating a Payment refund).`,
    codeSnippet: `// Example Resilience4j Circuit Breaker and Fallback in Spring Boot / NestJS style concept
@CircuitBreaker(name = "inventoryService", fallbackMethod = "inventoryFallback")
public BookResponse reserveInventory(String bookId, int qty) {
    // High-risk remote network call
    return restTemplate.postForObject("http://inventory-service/reserve", new ReserveReq(bookId, qty), BookResponse.class);
}

// Fallback method executes instantly if circuit is OPEN or downstream fails
public BookResponse inventoryFallback(String bookId, int qty, Throwable t) {
    logger.warn("Inventory service failed. Activating fallback for Book ID: {}", bookId);
    return new BookResponse(bookId, false, "Pending - Will retry asynchronously");
}`,
    diagram: `[Order Service] ────(1) Make Payment────> [Payment Service] (Success ✅)
       │
       ├────────────(2) Reserve Inventory──> [Inventory Service] (Failed ❌)
       │                                              │
       ▼                                              ▼
[Saga Rollback] ───(3) Refund Payment───> [Payment Service] (Compensating action)`,
    tags: ['Resilience', 'Circuit Breaker', 'Saga Pattern', 'Fault Tolerance', 'Code Decode']
  },
  {
    id: 'codedecode-distributed-tracing',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'How do you trace user requests across multiple microservices?',
    answer: 'Distributed tracing solves the problem of tracking requests across network boundaries using unique identifiers:\n\n• Trace ID: Generated at the entry point (API Gateway) for the entire user request and passed in HTTP headers to all downstream services.\n• Span ID: A unique identifier created for each individual sub-operation or internal service call within the trace.\n• Tracing Libraries: Sleuth / Micrometer automatically inject IDs into logs (MDC) and headers.\n• Collector / UI: Zipkin or Jaeger aggregates and visualizes the trace logs.',
    detailedExplanation: `When a client initiates a request (e.g., clicking "Place Order"), that request may hop through an API Gateway, an Authentication Service, an Order Service, a Payment Service, and an Email Service. If an error or a slow database query occurs on service #4, finding the root cause by searching separate container log files is nearly impossible.

**The Distributed Tracing Workflow**:
1. **API Gateway / Entry**: Intercepts the request. If no trace header exists, it generates a cryptographically random, unique **Trace ID** (e.g., \`4a3b7d8c\`).
2. **Context Propagation (B3 or W3C Specs)**:
   - When calling downstream services, the trace context is injected into HTTP Headers (e.g., \`traceparent: 00-4a3b7d8c...\` or \`X-B3-TraceId: 4a3b7d8c\`).
   - Downstream libraries extract these headers and attach them to the local execution thread (using Mapped Diagnostic Context - MDC).
3. **Span Hierarchies**:
   - Each hop or major logical block represents a **Span**.
   - A new **Span ID** is generated for each service call, referencing its parent span.
4. **Log Collection**:
   - Log frameworks format all output lines to automatically include \`[service-name, trace-id, span-id]\`.
   - Logging agents (e.g., Fluentd, Logstash) forward logs to an indexer (Elasticsearch, Zipkin).
   - In Zipkin/Jaeger, developers paste a Trace ID and get an interactive, color-coded waterfall timeline showing the exact latency and execution path of each microservice.`,
    codeSnippet: `// Concept of manual HTTP tracing context injection in headers
const traceId = generateUniqueId(); // e.g., "4a3b7d8c"
const parentSpanId = generateUniqueId();

// When making an outgoing request, inject tracing headers
const response = await fetch("https://payment-service/api/pay", {
  headers: {
    "X-B3-TraceId": traceId,
    "X-B3-SpanId": generateUniqueId(),
    "X-B3-ParentSpanId": parentSpanId,
    "X-B3-Sampled": "1" // Enable sampling
  }
});`,
    diagram: `[User Request] ───> [API Gateway] (Generates TraceID: T100, SpanID: S1)
                          │
                   (Passes TraceID: T100)
                          ▼
                   [Order Service] (SpanID: S2, Parent: S1)
                          │
                   (Passes TraceID: T100)
                          ▼
                   [Payment Service] (SpanID: S3, Parent: S2)`,
    tags: ['Tracing', 'Zipkin', 'Micrometer', 'Debugging', 'Observability', 'Code Decode']
  },
  {
    id: 'codedecode-data-consistency',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'How do you ensure data consistency in microservices?',
    answer: 'In distributed systems with the "Database-per-Service" pattern, you must choose between consistency models:\n\n• Strong Consistency: Handled via Two-Phase Commit (2PC). It guarantees real-time consistency but blocks database threads, reducing availability.\n• Eventual Consistency: Data becomes consistent after a short delay. Highly preferred for scalability.\n• Choreography Saga: Services communicate asynchronously via event brokers (e.g., Kafka) without a central controller.\n• Orchestration Saga: A central coordinator service commands each service and handles rollbacks.',
    detailedExplanation: `In monolithic architectures, a single database ensures consistency via ACID properties. In microservices, because each service owns its database, we must transition to **Eventual Consistency** using the **Saga Pattern**.

### 1. Two-Phase Commit (2PC) - Strong Consistency
- **Prepare Phase**: The coordinator asks all databases if they are ready to commit the transaction.
- **Commit Phase**: If all say yes, the coordinator tells them to commit.
- **Problem**: 2PC is a blocking protocol. If one service is slow, database connections and locks are held open, completely destroying system throughput.

### 2. Saga Choreography (Decentralized Event-Driven)
- **Workflow**: 
  - Order Service creates an order in pending state, then publishes an \`OrderCreated\` event to Kafka.
  - Payment Service listens to Kafka, charges the card, and publishes a \`PaymentCompleted\` event.
  - Inventory Service listens, reserves items, and publishes \`InventoryReserved\`.
- **Pros**: Highly decoupled, no single point of failure.
- **Cons**: Difficult to trace or debug when workflows contain dozens of services.

### 3. Saga Orchestration (Centralized Control)
- **Workflow**:
  - A dedicated \`OrderSagaOrchestrator\` acts as a manager.
  - It explicitly sends command messages to Payment Service ("Charge Card") and awaits response.
  - It then sends command to Inventory Service ("Deduct Stock").
  - If any step fails, the orchestrator issues specific rollback/compensating commands.
- **Pros**: Easy to monitor, simple workflow visualization, prevents circular dependencies.
- **Cons**: Orchestrator can become an over-centralized monolith of business logic.`,
    codeSnippet: `// Concept of a Choreography event consumer in Node.js
kafkaConsumer.on("message", async (message) => {
  const event = JSON.parse(message.value);
  
  if (event.type === "OrderCreated") {
    try {
      // 1. Execute local transaction
      await paymentDb.charge(event.orderId, event.amount);
      
      // 2. Publish success event
      await kafkaProducer.send("PaymentCompleted", { orderId: event.orderId });
    } catch (err) {
      // 3. Publish failure/compensation event if transaction fails
      await kafkaProducer.send("PaymentFailed", { orderId: event.orderId, reason: err.message });
    }
  }
});`,
    diagram: `[Choreography]:
[Order Service] ───(OrderCreated Event)───> [Kafka Broker] ───> [Payment Service]

[Orchestration]:
                  [Saga Orchestrator]
                    │             ▲
       Command Pay  │             │ Success
                    ▼             │
             [Payment Service]  [Inventory Service]`,
    tags: ['Data Consistency', 'Saga Pattern', 'Kafka', 'Transactions', 'Orchestration', 'Code Decode']
  },
  {
    id: 'codedecode-cap-theorem',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is the CAP Theorem and how does it affect Microservice architectures?',
    answer: 'The CAP Theorem states that in a distributed data store, you can only provide two out of three guarantees:\n\n• Consistency (C): Every read receives the most recent write or an error.\n• Availability (A): Every non-failing node returns a non-error response (without guarantee that it contains the absolute latest write).\n• Partition Tolerance (P): The system continues to operate despite network partition/messages drop.\n\nBecause network partitions (P) are inevitable, you MUST choose between Consistency (CP) or Availability (AP).',
    detailedExplanation: `In system design, network failures (partitions) will occur. Therefore, the "P" is non-negotiable. Designers of microservices are forced to select between:

### 1. CP Systems (Consistency + Partition Tolerance)
- **Choice**: Prioritize absolute data correctness.
- **Behavior during Partition**: If Service A cannot communicate with its replica or Service B due to a network break, it will **block** or return an **error** for any write/read requests to prevent serving stale or split-brain data.
- **Example**: Banking databases, stock trading systems, or ZooKeeper/Consul coordinate metadata. If nodes lose quorum, writes are completely disabled until partition is resolved.

### 2. AP Systems (Availability + Partition Tolerance)
- **Choice**: Prioritize keeping the service online and accepting requests.
- **Behavior during Partition**: If Service A cannot talk to Service B, Service A still processes reads and writes locally. The data will be stale for users talking to Service B, but the system remains fully operational.
- **Example**: Social media platforms (Facebook posts/likes), web carts, and distributed caches (DynamoDB, Cassandra). The system uses **eventual consistency** to merge states once the network partition heals.`,
    diagram: `                      ┌─────────────────┐
                      │   CAP THEOREM   │
                      └────────┬────────┘
                               │
            ┌──────────────────┴──────────────────┐
     (Partition occurs!)                  (Partition occurs!)
            ▼                                     ▼
      [ AP Choice ]                         [ CP Choice ]
Keep system 100% online.             Block requests to prevent
Serve slightly stale data.           serving inconsistent data.
(Eventual Consistency)               (Strong Consistency)`,
    tags: ['CAP Theorem', 'System Design', 'AP vs CP', 'Distributed Databases', 'Code Decode']
  },
  {
    id: 'codedecode-cqrs-event-sourcing',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is CQRS (Command Query Responsibility Segregation) and Event Sourcing?',
    answer: 'These are highly optimized patterns for high-throughput distributed systems:\n\n• CQRS: Splits the application into a "Command" model (handling updates, inserts, and writes) and a "Query" model (handling highly denormalized reads/searches), scaling them independently.\n• Event Sourcing: Never stores the current state of an object. Instead, it records every single state-change as a sequence of immutable events (e.g. "ItemAdded", "ItemRemoved") in an Event Store.\n• State Rebuilding: The current state of an entity is derived by replaying these events in order from time zero.',
    detailedExplanation: `### 1. Command Query Responsibility Segregation (CQRS)
In traditional CRUD databases, read queries (complex reports, search dashboards) compete for the same database locks and table indexes as write queries.
- **Write Side (Commands)**: Validates business invariants and saves updates in a transaction-friendly structure (e.g. SQL relational DB).
- **Read Side (Queries)**: Uses a denormalized database (e.g. MongoDB, Elasticsearch) optimized for fast key-value fetches and rich full-text search.
- **Sync**: Writes publish events that are captured by a projection processor, updating the read database asynchronously.

### 2. Event Sourcing
Instead of saving the final state of a Shopping Cart (e.g., \`cart_status = "CheckedOut"\`), we store all events:
1. \`CartCreated\`
2. \`ItemAdded (Book, Qty: 1)\`
3. \`ItemAdded (Laptop, Qty: 1)\`
4. \`ItemRemoved (Book)\`
5. \`OrderCheckedOut\`

- **Pros**: Perfect audit logs, time-travel debugging (re-run logic to see what state was on Tuesday at 3 PM), easy event-driven integration with other services.
- **Cons**: High learning curve, reading state requires applying events (resolved by storing "snapshots" of state every 100 events to speed up loads), handles schema changes of historical events carefully.`,
    codeSnippet: `// Simple state projection loop reconstructing a cart state from event store
interface Event {
  type: string;
  payload: any;
}

function rebuildCartState(historicalEvents: Event[]) {
  const cart = { items: [], checkedOut: false };
  
  for (const event of historicalEvents) {
    switch (event.type) {
      case "CartCreated":
        break;
      case "ItemAdded":
        cart.items.push(event.payload.item);
        break;
      case "ItemRemoved":
        cart.items = cart.items.filter(i => i.id !== event.payload.id);
        break;
      case "OrderCheckedOut":
        cart.checkedOut = true;
        break;
    }
  }
  return cart;
}`,
    diagram: `[Command/Write API] ────> [Write DB] ────> (Publishes Events)
                                              │
                                              ▼
[Query/Read API]   <──── [Read DB]  <──── [Event Projector]`,
    tags: ['CQRS', 'Event Sourcing', 'Architecture', 'System Design', 'Code Decode']
  },

  // --- 2. SYLLABUS EXPANSION: TOTAL OF 85+ MICROSERVICES FLASHCARDS ---

  // SECTION A: MICROSERVICES FUNDAMENTALS
  {
    id: 'ms-definition',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Junior',
    question: 'What is a Microservice Architecture?',
    answer: 'Microservices is an architectural style that structures an application as a collection of small, autonomous services designed around logical business subdomains. Each service runs in its own process, manages its own private database, and communicates via lightweight network protocols (HTTP REST, gRPC, or AMQP).',
    tags: ['Fundamentals', 'Microservices', 'Introduction']
  },
  {
    id: 'ms-core-characteristics',
    category: 'System Design',
    difficulty: 'Junior',
    question: 'What are the core characteristics of Microservices?',
    answer: 'The core characteristics include:\n\n• Organized around Business Capabilities (not technical layers).\n• Products over Projects: End-to-end service team ownership.\n• Decentralized Governance: Use the best tool/language for the job.\n• Decentralized Data Management: One private database per service.\n• Automated Infrastructure: Continuous Integration & Deployment (CI/CD).',
    tags: ['Characteristics', 'Architecture']
  },
  {
    id: 'ms-database-per-service-why',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'Why is the "Database-per-Service" pattern required in Microservices?',
    answer: 'It guarantees services remain loosely coupled. If services share a central database, a schema change in one service could immediately break another, and query resource contention can cause cascading outages. Private databases isolate data access completely behind API endpoints.',
    tags: ['Database', 'Data Partitioning', 'Coupling']
  },
  {
    id: 'ms-monolith-advantages',
    category: 'System Design',
    difficulty: 'Junior',
    question: 'When is a Monolith better than Microservices?',
    answer: 'Monoliths are superior for simple applications or early-stage startups because they have:\n\n• Lower operational overhead (no complex network topology or container management).\n• Simpler deployments (single artifact).\n• Fast in-memory communication.\n• Easy ACID transactional integrity across all entities.',
    tags: ['Monolith', 'Comparison']
  },
  {
    id: 'ms-shared-db-anti-pattern',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'Why is a shared database across Microservices considered a critical anti-pattern?',
    answer: 'It results in a "Distributed Monolith". It creates tight coupling at the database schema level, bypasses API encapsulation, creates single points of dynamic resource lock contention, and prevents different teams from working or scaling their services independently.',
    tags: ['Anti-Patterns', 'Database', 'Coupling']
  },
  {
    id: 'ms-bounded-context-defined',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'How does Domain-Driven Design’s "Bounded Context" map to Microservices?',
    answer: 'A Bounded Context defines a strict semantic boundary where a domain model is completely uniform and has a single meaning. Ideally, each microservice is designed to manage exactly one Bounded Context (e.g., isolating "Product Catalog" models from "Product Shipping" models).',
    tags: ['DDD', 'Bounded Context', 'Modeling']
  },
  {
    id: 'ms-cohesion-explained',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'What is high cohesion in Microservices?',
    answer: 'High cohesion means all capabilities and codes inside a single microservice are tightly related to solving one specific business function (e.g., payment processing). It ensures that changes to a business rule only require modifying a single microservice.',
    tags: ['Cohesion', 'Design Principles']
  },
  {
    id: 'ms-loose-coupling',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'What is loose coupling in Microservices?',
    answer: 'Loose coupling means microservices are highly independent. A service should be able to undergo internal rewrites, database changes, or independent deployments without forcing any other service to change its code or configuration.',
    tags: ['Coupling', 'Design Principles']
  },

  // SECTION B: MONOLITH DECOMPOSITION & SCALING
  {
    id: 'ms-decomposition-by-capability',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'How do you decompose a Monolith by Business Capability?',
    answer: 'By identifying the primary business functions of the organization (e.g., Inventory, Customer Management, Billing) and building microservices matching those capabilities, ensuring the technical architecture mirrors the business workflow.',
    tags: ['Decomposition', 'Strategy']
  },
  {
    id: 'ms-decomposition-by-subdomain',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'How do you decompose a Monolith by Subdomain?',
    answer: 'By analyzing the enterprise using Domain-Driven Design to identify subdomains:\n\n• Core: Custom secret sauce (e.g., real-time bidding algorithm).\n• Supporting: Needed but not unique (e.g., catalog).\n• Generic: Standard features (e.g., billing, identity). Each subdomain is isolated into its own service.',
    tags: ['Decomposition', 'DDD', 'Subdomains']
  },
  {
    id: 'ms-strangler-pattern-use',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'What is the Strangler Fig Pattern in Monolith Migration?',
    answer: 'A migration pattern where legacy monolithic systems are retired incrementally. A proxy intercepts web requests, routing legacy URLs to the old monolith, while routing newly carved-out URLs to fresh, scalable microservices.',
    tags: ['Strangler Fig', 'Migration']
  },
  {
    id: 'ms-shared-libs-tradeoff',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'What are the trade-offs of using shared libraries (e.g., JARs, NPMs) in Microservices?',
    answer: 'Shared libraries are great for non-business utility concerns (like standard logging formatters or JWT parsers), but they are dangerous for business logic because updating the library forces a coordinated re-compile and redeployment of all microservices, breaking autonomy.',
    tags: ['Shared Libraries', 'Coupling']
  },
  {
    id: 'ms-horizontal-scaling-def',
    category: 'System Design',
    difficulty: 'Junior',
    question: 'What is Horizontal Scaling (Scale-Out)?',
    answer: 'Adding more identical computing instances (servers or containers) to a pool of resources and distributing traffic across them. This is the primary method used to scale microservices to handle traffic spikes.',
    tags: ['Scaling', 'Infrastructure']
  },
  {
    id: 'ms-vertical-scaling-def',
    category: 'System Design',
    difficulty: 'Junior',
    question: 'What is Vertical Scaling (Scale-Up)?',
    answer: 'Increasing the physical resources (CPU cores, RAM capacity, SSD storage) of an existing single server node. It is simpler than horizontal scaling but is limited by strict physical hardware ceilings.',
    tags: ['Scaling', 'Hardware']
  },
  {
    id: 'ms-srp-service-level',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'How does Single Responsibility Principle apply to microservices boundaries?',
    answer: 'A service should have only one reason to change, meaning its entire operational focus is committed to a single functional goal. For example, if tax calculation rules change, only the Billing Service should be updated, never the Shipping Service.',
    tags: ['SRP', 'SOLID', 'Design']
  },

  // SECTION C: INTER-SERVICE COMMUNICATION
  {
    id: 'ms-sync-communication',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Junior',
    question: 'What is Synchronous inter-service communication?',
    answer: 'A network communication model where the sender service initiates a request (typically HTTP REST or gRPC) and blocks its executing thread, waiting actively for a response from the receiving service before proceeding.',
    tags: ['Communication', 'Synchronous']
  },
  {
    id: 'ms-async-communication',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Junior',
    question: 'What is Asynchronous inter-service communication?',
    answer: 'A network model where the sender publishes a message to an intermediary message broker (like Kafka or RabbitMQ) and immediately continues executing its local thread without waiting for any consumer to process it.',
    tags: ['Communication', 'Asynchronous']
  },
  {
    id: 'ms-rest-protocol',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'How does REST work for microservice communication?',
    answer: 'REST is a stateless, text-based architectural style communicating over HTTP/1.1 or HTTP/2. It uses standard HTTP verbs (GET, POST, PUT, DELETE) and exchanges human-readable data format payloads, primarily JSON.',
    tags: ['REST', 'HTTP']
  },
  {
    id: 'ms-grpc-protocol',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'How does gRPC work and why is it faster than REST?',
    answer: 'gRPC is a high-performance RPC framework developed by Google. It leverages HTTP/2 exclusively for binary framing and multiplexing, and serializes compact binary Protocol Buffers (Protobuf) instead of verbose, plain-text JSON.',
    tags: ['gRPC', 'Protobuf', 'Performance']
  },
  {
    id: 'ms-webclient-reactive',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'What is Spring WebClient and why is it preferred over RestTemplate?',
    answer: 'WebClient is a non-blocking, reactive HTTP client. Unlike the blocking RestTemplate, WebClient processes requests asynchronously over an event-loop, allowing a single thread to coordinate thousands of concurrent requests.',
    tags: ['Spring Boot', 'WebClient', 'Reactive']
  },
  {
    id: 'ms-openfeign-declarative',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'What is Spring Cloud OpenFeign and how does it declare APIs?',
    answer: 'It is a declarative web client. You define a standard Java Interface decorated with Spring Web annotations (`@GetMapping`, `@PostMapping`), and OpenFeign automatically generates the execution logic and balances calls at runtime.',
    tags: ['OpenFeign', 'Spring Cloud']
  },
  {
    id: 'ms-timeout-consequence',
    category: 'System Design',
    difficulty: 'Junior',
    question: 'What happens if you do not configure timeouts on HTTP clients?',
    answer: 'By default, clients wait indefinitely or for extreme periods. If a downstream service slows down, all client threads will hang, waiting for responses, quickly exhausting the container\'s thread pool and crashing the service.',
    tags: ['Timeouts', 'Failures', 'Resilience']
  },
  {
    id: 'ms-http-hol-blocking',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is HTTP/1.1 Head-of-Line (HOL) Blocking?',
    answer: 'In HTTP/1.1, a client can only send one request at a time over a single TCP connection. If a request is delayed (head of line), all subsequent requests in the queue must wait. HTTP/2 solves this via stream multiplexing.',
    tags: ['Protocols', 'HTTP/1.1', 'HOL Blocking']
  },
  {
    id: 'ms-grpc-streaming-modes',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'What are the four streaming modes supported by gRPC?',
    answer: '• Unary: Simple single request, single response.\n• Server Streaming: One request, client receives a stream of multiple responses.\n• Client Streaming: Client sends a stream of requests, gets one final response.\n• Bidirectional Streaming: Both client and server send streams concurrently.',
    tags: ['gRPC', 'Streaming']
  },
  {
    id: 'ms-backpressure-reactive',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is Backpressure in reactive microservice streams?',
    answer: 'Backpressure is a flow-control mechanism where a downstream consumer service explicitly signals to an upstream producer service how much data it is currently capable of processing, preventing the consumer from being overwhelmed.',
    tags: ['Reactive', 'Backpressure', 'WebFlux']
  },

  // SECTION D: SERVICE DISCOVERY & REGISTRY
  {
    id: 'ms-service-discovery-registry',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Junior',
    question: 'What is the role of a Service Registry in Microservices?',
    answer: 'A central lookup database (like Netflix Eureka or Consul) that dynamically tracks the active network coordinates (IP addresses and ports) of all running microservice instances in the cluster.',
    tags: ['Service Discovery', 'Eureka']
  },
  {
    id: 'ms-eureka-heartbeats-lease',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'How do Eureka heartbeats and evictions work?',
    answer: 'Clients register their dynamic IPs at startup. Every 30 seconds, clients send an HTTP PUT heartbeat to renew their lease. If Eureka Server receives no heartbeat for 90 seconds, it evicts the instance from the pool.',
    tags: ['Eureka', 'Heartbeat']
  },
  {
    id: 'ms-eureka-self-preservation-triggers',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is Eureka’s Self-Preservation Mode and why is it triggered?',
    answer: 'A protection mode triggered if client heartbeats drop below 85% of expected renewals. Eureka assumes there is a network partition (rather than all services crashing), stops evicting instances, and protects healthy routes.',
    tags: ['Eureka', 'Self-Preservation']
  },
  {
    id: 'ms-client-side-discovery-flow',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'How does client-side service discovery work?',
    answer: 'The calling microservice queries the Service Registry once, caches the active list of backend instance IPs locally, and uses local libraries (like Spring Cloud LoadBalancer) to select which IP to call directly.',
    tags: ['Service Discovery', 'Client-side']
  },
  {
    id: 'ms-server-side-discovery-flow',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'How does server-side service discovery work?',
    answer: 'The client sends requests to a central Load Balancer/Proxy (like Kubernetes Kube-Proxy). The Proxy queries the service registry internally and routes the request to a healthy backend container instance.',
    tags: ['Service Discovery', 'Server-side']
  },
  {
    id: 'ms-zookeeper-quorum',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'How does ZooKeeper differ from Eureka in terms of consistency?',
    answer: '• ZooKeeper is a CP system: It prioritizes strict data consistency. If a network partition occurs and quorum is lost, ZooKeeper blocks writes/reads.\n• Eureka is an AP system: It prioritizes availability over consistency, serving cached IPs even if stale.',
    tags: ['ZooKeeper', 'Eureka', 'CAP']
  },
  {
    id: 'ms-dns-k8s-discovery',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'How does Kubernetes handle Service Discovery natively?',
    answer: 'K8s utilizes CoreDNS. When a Service object is created, it gets a stable DNS name (e.g., `user-service`). Downstream pods can call `http://user-service` directly, and K8s automatically load balances to the pod IPs.',
    tags: ['Kubernetes', 'DNS', 'Service Discovery']
  },
  {
    id: 'ms-registry-down-impact',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Junior',
    question: 'What happens if Eureka Server goes down?',
    answer: 'Existing services continue communicating perfectly because they hold a local, cached copy of the registry. However, no new instances can register, and crashed instances will not be evicted, eventually causing call failures.',
    tags: ['Eureka', 'Infrastructure']
  },

  // SECTION E: API GATEWAY & LOAD BALANCING
  {
    id: 'ms-gateway-responsibilities',
    category: 'System Design',
    difficulty: 'Junior',
    question: 'What are the main responsibilities of an API Gateway?',
    answer: 'It acts as the single point of entry, providing:\n\n• Dynamic Routing to downstream services.\n• Centralized Security & Authentication (JWT validation).\n• Rate Limiting and SLA controls.\n• CORS configuration and SSL termination.',
    tags: ['Gateway', 'Security']
  },
  {
    id: 'ms-gateway-vs-reverse-proxy',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'How does an API Gateway differ from a standard Reverse Proxy (Nginx)?',
    answer: 'A Reverse Proxy handles generic web tasks like SSL termination and path routing. An API Gateway is application-aware, integrating directly with service registries, validating business JWTs, and running custom filter code.',
    tags: ['Gateway', 'Nginx']
  },
  {
    id: 'ms-spring-gateway-components',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'What are Route Predicates and Filters in Spring Cloud Gateway?',
    answer: '• Predicates: Evaluate request attributes (headers, paths, parameters) to match a route.\n• Filters: Run code before (Pre-filters) or after (Post-filters) forwarding the request to inject headers or modify responses.',
    tags: ['Spring Cloud', 'Gateway', 'Filters']
  },
  {
    id: 'ms-bff-pattern',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is the Backend-For-Frontend (BFF) Pattern?',
    answer: 'A pattern where you build dedicated API Gateways for specific client types (e.g., one BFF for Mobile, one BFF for Web). It prevents a single gateway from becoming a bloated monolith of client-specific formatting logic.',
    tags: ['BFF', 'Design Patterns']
  },
  {
    id: 'ms-load-balancing-types',
    category: 'System Design',
    difficulty: 'Junior',
    question: 'What is client-side vs server-side load balancing?',
    answer: '• Server-Side: Traffic hits a physical load balancer appliance which routes to backend IPs.\n• Client-Side: The client code itself carries the list of backend IPs and balances calls locally, eliminating extra proxy hops.',
    tags: ['Load Balancing', 'Proxy']
  },
  {
    id: 'ms-round-robin',
    category: 'System Design',
    difficulty: 'Junior',
    question: 'How does Round Robin load balancing work?',
    answer: 'A simple load balancing algorithm that distributes incoming requests sequentially across the list of healthy service instances (e.g., Request 1 to IP A, Request 2 to IP B, Request 3 to IP C, then repeat).',
    tags: ['Load Balancing', 'Algorithms']
  },
  {
    id: 'ms-gateway-cors-header',
    category: 'System Design',
    difficulty: 'Junior',
    question: 'Why should CORS be configured at the API Gateway instead of individual microservices?',
    answer: 'Because browser preflight `OPTIONS` requests hit the Gateway first. If configured on individual services, the Gateway might block the `OPTIONS` request before it reaches the target service, resulting in browser CORS errors.',
    tags: ['CORS', 'Gateway']
  },
  {
    id: 'ms-ip-whitelisting-security',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'What is IP Whitelisting in microservices network security?',
    answer: 'A security practice where downstream microservices only accept incoming HTTP requests that originate from the specific IP address of the API Gateway, blocking direct internet access to internal ports.',
    tags: ['Security', 'Network']
  },

  // SECTION F: RESILIENCE & FAULT TOLERANCE
  {
    id: 'ms-cascading-failure-cause',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'How does a slow database query cause a Cascading Outage?',
    answer: 'A slow DB query blocks Tomcat threads in Service C. Upstream Service B is blocked waiting for Service C, exhausting B\'s thread pool. Upstream Service A is blocked waiting for B, taking down the entire system.',
    tags: ['Cascading Failure', 'Outage']
  },
  {
    id: 'ms-circuit-breaker-states-detail',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'What are the CLOSED, OPEN, and HALF-OPEN states of a Circuit Breaker?',
    answer: '• CLOSED: Normal operation; requests pass through.\n• OPEN: Failures crossed the threshold. Requests fail-fast instantly with fallbacks.\n• HALF-OPEN: Cool-down over. Allows limited test traffic to check if downstream has recovered.',
    tags: ['Circuit Breaker', 'Resilience']
  },
  {
    id: 'ms-resilience4j-modules',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'What core modules are provided by Resilience4j?',
    answer: 'Resilience4j provides lightweight, native decorators:\n\n• CircuitBreaker (Fault tolerance).\n• Retry (Automatic retry).\n• RateLimiter (Rate controls).\n• Bulkhead (Resource isolation).\n• TimeLimiter (Timeout handling).',
    tags: ['Resilience4j', 'Fault Tolerance']
  },
  {
    id: 'ms-bulkhead-types',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is the difference between Semaphore vs Threadpool Bulkheads?',
    answer: '• Semaphore: Restricts the count of concurrent executions running on the calling thread (low CPU overhead).\n• Threadpool: Allocates a dedicated thread pool for a specific call, fully isolating thread resources from Tomcat (high CPU overhead).',
    tags: ['Bulkhead', 'Isolation']
  },
  {
    id: 'ms-fallback-mechanism-use',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Junior',
    question: 'What is a Fallback Method in circuit breakers?',
    answer: 'A backup method that executes immediately when the main call fails or the circuit is OPEN. It returns safe, default, or cached data (e.g., "Feature temporarily unavailable") to prevent throwing errors to users.',
    tags: ['Fallback', 'Resilience']
  },
  {
    id: 'ms-hystrix-vs-resilience4j-diff',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'Why did Resilience4j replace Netflix Hystrix?',
    answer: 'Hystrix was deprecated, heavy, and forced a Threadpool model. Resilience4j is highly lightweight, built around Java 8 functional decorators, and supports semaphore limits natively without thread-context switching.',
    tags: ['Resilience4j', 'Hystrix']
  },
  {
    id: 'ms-exponential-backoff-jitter',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'What is the purpose of adding "Jitter" to exponential backoff?',
    answer: 'Jitter adds random noise (variance) to retry delay intervals. Without jitter, multiple crashed clients retrying at identical backoff intervals will hit the database in synchronized waves, crashing it again.',
    tags: ['Retry', 'Jitter', 'Backoff']
  },
  {
    id: 'ms-rate-limiter-token-bucket',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'How does the Token Bucket algorithm enforce rate limiting?',
    answer: 'Tokens are added to a bucket at a fixed rate. Each request consumes one token. If the bucket is empty, requests are rejected with HTTP 429. This supports absorbing brief bursts of traffic while enforcing a strict limit over time.',
    tags: ['Rate Limiting', 'Algorithms']
  },

  // SECTION G: CENTRALIZED CONFIGURATION
  {
    id: 'ms-centralized-config-benefits',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Junior',
    question: 'What is Spring Cloud Config Server?',
    answer: 'A centralized configuration service that connects to a Git, database, or HashiCorp Vault backend, serving environment-specific properties to all active microservice clients over HTTP.',
    tags: ['Configuration', 'Spring Cloud']
  },
  {
    id: 'ms-refreshscope-annotation',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'How does `@RefreshScope` update properties dynamically?',
    answer: 'When a dynamic property is updated, hitting `/actuator/refresh` destroys the existing Spring beans inside the `@RefreshScope` and recreates them lazily, injecting the new property values from Config Server.',
    tags: ['Spring Boot', 'RefreshScope']
  },
  {
    id: 'ms-spring-cloud-bus-brokers',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'How does Spring Cloud Bus automate config refreshes across replicas?',
    answer: 'It connects all instances to a shared RabbitMQ or Kafka topic. When a property changes in Git, hitting `/actuator/bus-refresh` on one instance broadcasts an event, prompting all replicas to refresh their context.',
    tags: ['Spring Cloud Bus', 'Kafka', 'RabbitMQ']
  },
  {
    id: 'ms-vault-config-integration',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'How do you secure highly sensitive configurations (e.g., passwords, API keys)?',
    answer: 'By integrating HashiCorp Vault with Spring Cloud Config. Sensitive properties are encrypted on disk and decrypted inside Vault, with access controlled via temporal tokens and Kubernetes Service Accounts.',
    tags: ['Vault', 'Security', 'Secrets']
  },
  {
    id: 'ms-gitops-config-management',
    category: 'System Design',
    difficulty: 'Junior',
    question: 'What are the benefits of storing configuration in Git?',
    answer: 'It enables "GitOps": configuration histories are version-controlled, changes can be audited and reviewed via Pull Requests, and rolling back a property change is as simple as reverting a Git commit.',
    tags: ['GitOps', 'Configuration']
  },

  // SECTION H: DISTRIBUTED TRACING & OBSERVABILITY
  {
    id: 'ms-distributed-tracing-definition',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Junior',
    question: 'What is Distributed Tracing?',
    answer: 'The process of tracking and analyzing request execution paths across multiple network hops and container boundaries using unique Trace and Span identifiers.',
    tags: ['Tracing', 'Observability']
  },
  {
    id: 'ms-trace-id-vs-span-id',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'What is the difference between a Trace ID and a Span ID?',
    answer: '• Trace ID: A single, unique identifier generated at the gateway that represents the entire end-to-end request lifecycle.\n• Span ID: A unique ID generated for each individual sub-operation or microservice hop inside that trace.',
    tags: ['Tracing', 'Trace ID', 'Span ID']
  },
  {
    id: 'ms-micrometer-tracing',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'What is Micrometer Tracing (formerly Spring Cloud Sleuth)?',
    answer: 'A Spring library that automatically intercepts incoming HTTP calls, extracts tracing headers, attaches Trace and Span IDs to ThreadLocal logs (MDC), and injects headers into outbound HTTP calls.',
    tags: ['Sleuth', 'Micrometer', 'Spring Boot']
  },
  {
    id: 'ms-zipkin-jaeger-role',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Junior',
    question: 'What are Zipkin and Jaeger?',
    answer: 'Distributed tracing visualization backends. They receive JSON trace span data from microservices, index them, and render interactive waterfall timelines showing latency and errors.',
    tags: ['Zipkin', 'Jaeger', 'Visualization']
  },
  {
    id: 'ms-mdc-logging-threadlocal',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'How does MDC (Mapped Diagnostic Context) work internally?',
    answer: 'It utilizes `ThreadLocal` storage inside logging libraries (Logback/Log4j) to hold context metadata (e.g., TraceID). Every print statement on that execution thread automatically appends this metadata, grouping logs together.',
    tags: ['MDC', 'ThreadLocal', 'Logging']
  },
  {
    id: 'ms-opentelemetry-standard',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is OpenTelemetry (OTel) and why is it preferred?',
    answer: 'An open-source CNCF standard merging tracing, metrics, and logs into a single vendor-neutral API and SDK, allowing developers to switch monitoring backends (e.g., Dynatrace to Datadog) without code rewrites.',
    tags: ['OpenTelemetry', 'OTel', 'Standard']
  },
  {
    id: 'ms-opentelemetry-collector',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is the OpenTelemetry Collector?',
    answer: 'A high-performance proxy service that runs alongside microservices. It receives trace and metric data locally, processes/filters them, and forwards them in bulk to remote visualization backends.',
    tags: ['OpenTelemetry', 'OTel', 'Infrastructure']
  },
  {
    id: 'ms-asynchronous-tracing-kafka',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'How do you propagate trace contexts across Kafka message brokers?',
    answer: 'By injecting tracing identifiers (Trace ID, Span ID) directly into the Kafka Record Headers when producing an event, and extracting those headers inside the Consumer listener to restore the context.',
    tags: ['Kafka', 'Tracing', 'Context Propagation']
  },

  // SECTION I: EVENT-DRIVEN ARCHITECTURE & KAFKA
  {
    id: 'ms-kafka-topic-partition',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'Explain Kafka Topic, Partition, and offset.',
    answer: '• Topic: Logical stream category (e.g., `order-events`).\n• Partition: Physical log segments on disk enabling parallel writes/reads.\n• Offset: A unique sequential ID assigned to each message inside a partition.',
    tags: ['Kafka', 'Partitions', 'Offset']
  },
  {
    id: 'ms-kafka-ordering-guarantee',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'How do you guarantee strict message ordering in Apache Kafka?',
    answer: 'By publishing messages with a specific Partition Key (e.g., `OrderId`). Kafka hashes this key, guaranteeing all messages with the same key always route to the exact same partition, where ordering is guaranteed.',
    tags: ['Kafka', 'Ordering', 'Partitions']
  },
  {
    id: 'ms-kafka-consumer-group-scaling',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'How do Kafka Consumer Groups enable scaling?',
    answer: 'Multiple consumers can join a group. Each consumer is assigned specific partitions. No two consumers in a single group can read from the same partition, enabling safe, concurrent message consumption without double-processing.',
    tags: ['Kafka', 'Consumer Groups', 'Scaling']
  },
  {
    id: 'ms-kafka-compaction',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is Topic Compaction in Apache Kafka?',
    answer: 'A cleanup policy that guarantees Kafka will retain at least the latest value/message for each message key within a topic partition, discarding older updates to save disk space and speed up state recovery.',
    tags: ['Kafka', 'Compaction', 'Storage']
  },
  {
    id: 'ms-kafka-broker-leader-replica',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'What are Kafka Broker Leaders and Replicas?',
    answer: 'Every partition has one Broker designated as the **Leader** (handles all reads and writes) and zero or more **Followers** acting as replicas, copying log records asynchronously to ensure high fault tolerance.',
    tags: ['Kafka', 'Broker', 'Replication']
  },
  {
    id: 'ms-kafka-isr-defined',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is an In-Sync Replica (ISR) in Apache Kafka?',
    answer: 'The set of follower replicas that are currently up-to-date with the leader broker\'s log. If a leader broker crashes, only a follower currently in the ISR pool can be elected as the new partition leader.',
    tags: ['Kafka', 'ISR', 'Fault Tolerance']
  },
  {
    id: 'ms-kafka-delivery-guarantees',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'Explain At-Least-Once, At-Most-Once, and Exactly-Once delivery in Kafka.',
    answer: '• At-Most-Once: Consumer commits offset first, then processes. Messages can be lost but never duplicated.\n• At-Least-Once: Consumer processes message first, then commits. No message lost, but duplication is possible.\n• Exactly-Once: Leverages Kafka transactions to guarantee processing occurs exactly once.',
    tags: ['Kafka', 'Transactions', 'Reliability']
  },
  {
    id: 'ms-kafka-idempotency',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'What is Idempotency and why is it critical in message consumers?',
    answer: 'Idempotency guarantees that processing the same message multiple times results in the same outcome. Because network retries can cause duplicate delivery, consumers must use an Idempotency Key to deduplicate messages.',
    tags: ['Idempotency', 'Kafka', 'Data Integrity']
  },

  // SECTION J: SAGA & EVENTUAL CONSISTENCY
  {
    id: 'ms-two-phase-commit-drawbacks',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'What are the main drawbacks of the Two-Phase Commit (2PC) protocol?',
    answer: 'It is a highly blocking, synchronous protocol. If one node experiences a network delay during the prepare/commit phase, all other database engines must hold locks indefinitely, causing port exhaustion and deadlocks.',
    tags: ['2PC', 'ACID', 'Transactions']
  },
  {
    id: 'ms-saga-pattern',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'What is the Saga Pattern in Microservices?',
    answer: 'An architectural pattern that manages distributed transactions using a sequence of local transactions. Each local transaction updates its local database, commits, and publishes an event prompting the next step.',
    tags: ['Saga', 'Distributed Transactions']
  },
  {
    id: 'ms-saga-choreography-flow',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'How does decentralized Saga Choreography work?',
    answer: 'Services communicate asynchronously via event brokers (e.g., Kafka) without any central coordinator. Each service listens to events, executes its local database write, and publishes a new event to trigger the next service.',
    tags: ['Saga', 'Choreography', 'Decentralized']
  },
  {
    id: 'ms-saga-orchestration-flow',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'How does centralized Saga Orchestration work?',
    answer: 'A dedicated coordinator service acts as the orchestrator, sending explicit command messages to each individual microservice, awaiting responses, and initiating compensating steps if a failure occurs.',
    tags: ['Saga', 'Orchestration', 'Centralized']
  },
  {
    id: 'ms-saga-orchestrator-frameworks',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'What frameworks help implement Orchestrated Sagas?',
    answer: 'Frameworks like **Temporal.io** or **Camunda**. They maintain persistent, event-sourced workflow state machines, automatically coordinating retries, tracking transaction execution logs, and executing compensations.',
    tags: ['Saga', 'Temporal', 'Orchestration']
  },
  {
    id: 'ms-distributed-locks-redisson',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'How do you implement Distributed Locking using Redis?',
    answer: 'By using the Redlock algorithm (via libraries like Redisson). It sets a unique string key in Redis with a Time-To-Live (TTL) lease. Downstream threads must acquire this lock before writing, preventing race conditions across clusters.',
    tags: ['Locks', 'Redis', 'Concurrency']
  },
  {
    id: 'ms-read-your-own-writes',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'What is the "Read-Your-Own-Writes" consistency model?',
    answer: 'A user experience consistency guarantee. If a user updates their profile picture, they must see the new picture immediately upon refreshing, even if downstream asynchronous background database replicas are still syncing.',
    tags: ['Consistency', 'User Experience']
  },

  // SECTION K: CQRS & EVENT SOURCING
  {
    id: 'ms-cqrs-definition',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is CQRS and what problem does it solve?',
    answer: 'Command Query Responsibility Segregation. It separates write models (commands) from read models (queries), allowing you to optimize, structure, and scale database systems completely independently.',
    tags: ['CQRS', 'Architecture']
  },
  {
    id: 'ms-event-sourcing-definition',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is the core principle of Event Sourcing?',
    answer: 'Never store the current state of an object in a table. Instead, record every individual state change as an immutable chronological sequence of events (an Event Store). Deriving current state is done by replaying logs.',
    tags: ['Event Sourcing', 'Audit']
  },
  {
    id: 'ms-event-sourcing-snapshots',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is a "Snapshot" in Event Sourcing?',
    answer: 'A cached state of an entity saved at a specific event offset (e.g., every 100 events). When rebuilding state, you load the latest snapshot and only replay events occurring after that offset, drastically improving performance.',
    tags: ['Event Sourcing', 'Snapshots', 'Performance']
  },
  {
    id: 'ms-event-versioning-sourcing',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Senior (10+ YOE)',
    question: 'How do you handle schema versioning changes in Event Sourcing?',
    answer: 'By using Upcasting. Because historical events in the Event Store are immutable and cannot be edited, an "Upcaster" interceptor parses outdated event payloads on-the-fly, transforming their schema before they hit the state replayer.',
    tags: ['Event Sourcing', 'Versioning', 'Upcasting']
  },
  {
    id: 'ms-cqrs-projection-update',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is a Projection in CQRS and how is it updated?',
    answer: 'A read-optimized, denormalized view of data. It is updated asynchronously by a background projection processor that listens to events emitted by the command database, converting raw writes into clean read structures.',
    tags: ['CQRS', 'Projections']
  },

  // SECTION L: SECURITY & DEPLOYMENT
  {
    id: 'ms-security-token-propagation',
    category: 'Distributed Architectural Patterns',
    difficulty: 'Mid',
    question: 'How does security token propagation work in Microservices?',
    answer: 'The client sends a JWT to the API Gateway. Downstream HTTP clients (like OpenFeign) use interceptors to copy this active JWT from the security thread context and inject it into outbound authorization headers.',
    tags: ['Security', 'JWT', 'Token Propagation']
  },
  {
    id: 'ms-kubernetes-pod-def',
    category: 'System Design',
    difficulty: 'Junior',
    question: 'What is a Kubernetes Pod?',
    answer: 'The smallest deployable unit in Kubernetes, representing a single running process in your cluster. A pod wraps one or more tightly coupled application containers, sharing storage, IP address, and port space.',
    tags: ['Kubernetes', 'Pods', 'Containers']
  },
  {
    id: 'ms-k8s-service-types',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'What is a Kubernetes Service and what are its core types?',
    answer: 'An abstract way to expose an application running on a set of Pods as a network service. Core types include:\n\n• ClusterIP: Exposes Service on cluster-internal IP.\n• NodePort: Exposes Service on each Node\'s static port.\n• LoadBalancer: Exposes Service externally via cloud provider.',
    tags: ['Kubernetes', 'Service', 'K8s']
  },
  {
    id: 'ms-k8s-ingress-controller',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'What is an Ingress Controller in Kubernetes?',
    answer: 'An API object that manages external access to services in a cluster, typically providing HTTP routing, SSL termination, path-based routing, and load balancing, acting as the gateway to your Kubernetes cluster.',
    tags: ['Kubernetes', 'Ingress']
  },
  {
    id: 'ms-k8s-secrets-configmaps',
    category: 'System Design',
    difficulty: 'Junior',
    question: 'What is the difference between ConfigMaps vs Secrets in Kubernetes?',
    answer: '• ConfigMap: Stores non-sensitive, plain-text configuration data (e.g., application properties).\n• Secret: Stores highly sensitive data (e.g., API keys, DB passwords, SSH credentials) in an obfuscated/encrypted format.',
    tags: ['Kubernetes', 'Secrets', 'ConfigMaps']
  },
  {
    id: 'ms-k8s-probes-liveness-readiness',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'What is the difference between Liveness and Readiness Probes?',
    answer: '• Liveness: Checks if a container has crashed or entered an unrecoverable state. If it fails, K8s restarts it.\n• Readiness: Checks if a container is fully loaded and ready to accept web traffic. If it fails, traffic is diverted.',
    tags: ['Kubernetes', 'Probes', 'Health']
  },
  {
    id: 'ms-service-mesh-defined',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is a Service Mesh (e.g. Istio) and how does it differ from an API Gateway?',
    answer: 'An API Gateway manages North-South traffic (entering the system from clients). A Service Mesh (like Istio) manages East-West traffic (internal service-to-service communication), injecting sidecar proxies to handle mutual TLS, tracing, and routing.',
    tags: ['Service Mesh', 'Istio', 'mTLS']
  },
  {
    id: 'ms-zero-downtime-k8s',
    category: 'System Design',
    difficulty: 'Mid',
    question: 'How do you achieve Zero-Downtime Deployment in Kubernetes?',
    answer: 'By utilizing Rolling Updates. K8s gradually spins up new v2 containers, waits for their readiness probes to pass, and only then terminates the old v1 containers, ensuring active user traffic is never interrupted.',
    tags: ['Kubernetes', 'Deployments', 'Zero-Downtime']
  },
  {
    id: 'ms-mtls-security',
    category: 'System Design',
    difficulty: 'Senior (10+ YOE)',
    question: 'What is mutual TLS (mTLS) and why is it used inside clusters?',
    answer: 'mTLS requires both the client and server to authenticate each other\'s TLS certificates before establishing a connection, preventing eavesdropping and spoofing attacks within internal container networks.',
    tags: ['mTLS', 'Security', 'TLS']
  }
];
