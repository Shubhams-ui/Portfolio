import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "signal-iq",
    index: "01",
    name: "Signal-IQ",
    subtitle: "Smart Traffic Management System",
    discipline: "Computer vision / control systems",
    problem:
      "Fixed-cycle signals keep allocating green time to empty approaches while queues build elsewhere.",
    summary:
      "AI-powered traffic management using YOLOv8 and computer vision to estimate vehicle density and optimize traffic signals at four-way intersections.",
    stack: ["Python", "FastAPI", "YOLOv8", "MongoDB"],
    highlights: [
      "Vehicle detection and density estimation",
      "Adaptive traffic signal control",
      "Emergency vehicle detection",
      "Emergency signal preemption",
      "ML-based traffic demand forecasting",
      "Real-time monitoring dashboard",
      "MongoDB persistence",
    ],
    metric: { value: "78", label: "backend tests · 76 pass · 0 fail" },
    visual: "traffic",
    caseStudy: {
      context: [
        "Signal-IQ began with a concrete inefficiency: a four-way intersection controlled on a fixed schedule has no idea which approach actually holds the most vehicles. Cameras already watch many junctions; the missing piece is a system that turns frames into a demand signal and then into a control decision.",
        "The project combines a YOLOv8 detection layer, a density-estimation stage, an adaptive signal controller, and a FastAPI / MongoDB backend with a monitoring dashboard. It was built as an applied computer-vision system rather than a single-model demonstration.",
      ],
      problem: [
        "At a four-way intersection, green time is a shared, zero-sum resource. Allocating it without current demand information wastes capacity on empty approaches while queues build on others.",
        "Any automated approach also has to remain safe and legible. The controller must be able to explain and override its own decisions, and an emergency vehicle must take priority over normal phasing.",
      ],
      constraints: [
        "Detection runs on camera frames where vehicles occlude one another and lighting changes.",
        "The signal model is discrete: phases advance in order and only one approach holds green at a time in the simplified controller.",
        "Emergency preemption has to outrank demand-based timing, not compete with it.",
        "The backend needs a testable contract between vision, control and persistence.",
        "Monitoring is part of the system; signal state cannot disappear into a model process.",
      ],
      architecture: {
        caption:
          "Camera frames become detections, detections become demand, and demand becomes signal timing. Persisted state feeds the monitoring dashboard.",
        nodes: [
          {
            label: "Video / Input",
            detail: "Frames from the intersection camera feed enter the pipeline.",
            tag: "Input",
          },
          {
            label: "YOLOv8 detection",
            detail: "Vehicles are localised in each frame as bounding boxes.",
            tag: "Vision",
          },
          {
            label: "Density estimation",
            detail: "Detections are aggregated into a demand value per approach.",
            tag: "Estimate",
          },
          {
            label: "Adaptive controller",
            detail: "Green time is allocated from demand; emergency preemption overrides it.",
            tag: "Control",
          },
          {
            label: "MongoDB / dashboard",
            detail: "Signal and density state is persisted for real-time monitoring.",
            tag: "Data",
          },
        ],
      },
      decisions: [
        {
          title: "Separate detection from density estimation",
          body: "YOLOv8 returns vehicle bounding boxes for a frame. The controller needs a stable, per-approach demand value, not a box list. Keeping detection and aggregation as separate stages lets the density logic be exercised without running a model, and keeps the signal policy independent of the detector implementation.",
          tradeoff:
            "Aggregation introduces a lag between what the camera sees and what the controller acts on. Passing raw detection counts straight into signal timing reacts faster, but treats single-frame noise as real demand.",
        },
        {
          title: "A deterministic phase machine with demand-derived holds",
          body: "The controller advances through explicit phases and computes each green hold from the current density estimate. The active approach, remaining hold and next transition are all known values, so the state machine can be inspected and tested. Emergency preemption is modelled as an override of that machine rather than as a special case scattered through the code.",
          tradeoff:
            "A one-approach-at-a-time cycle is simple to validate, but it does not model protected turns or compatible movements that could run together. A production intersection needs a richer phase table; the simplified model is the right shape for proving the demand logic first.",
        },
        {
          title: "FastAPI as a boundary, MongoDB for state",
          body: "The vision pipeline, signal logic and dashboard meet at a FastAPI backend. MongoDB persistence gives the monitoring dashboard a history of density and signal state rather than one ephemeral snapshot. The backend suite exercises that service boundary: 78 tests, 76 passing, 0 failures.",
          tradeoff:
            "A service boundary and a database add latency and operational surface compared with an in-process loop. For a single-camera prototype that is a deliberate cost: it makes the system observable, testable and closer to how a real deployment would be assembled.",
        },
      ],
      tradeoffs: [
        {
          label: "Recall vs. false positives",
          body: "A detector tuned for more detections also produces more false positives, which inflate the density estimate. The aggregation layer has to absorb that noise instead of letting one frame re-time the junction.",
        },
        {
          label: "Responsiveness vs. stability",
          body: "Short holds react quickly but can thrash between approaches. Longer holds are stable but leave green time stranded on an empty approach when demand moves.",
        },
        {
          label: "Simplicity vs. signal realism",
          body: "Single-approach phasing keeps the control loop legible. Protected turns, pedestrian intervals and compatible movements sit outside the current model.",
        },
        {
          label: "Persistence vs. latency",
          body: "MongoDB makes the dashboard and history possible, at the cost of round-trips that an in-memory controller would never pay.",
        },
      ],
      implementation: [
        {
          label: "Vision loop",
          body: "Camera frames enter the YOLOv8 detection stage. Detections are grouped by approach and converted into density estimates for the north, south, east and west approaches.",
        },
        {
          label: "Control loop",
          body: "The adaptive controller allocates green time from those estimates, advances through phases, and hands priority to an emergency vehicle when one is detected.",
        },
        {
          label: "Forecasting",
          body: "Alongside current-density control, the project includes an ML-based traffic demand forecasting component used to reason about upcoming demand.",
        },
        {
          label: "Service and persistence",
          body: "FastAPI forms the application boundary. MongoDB stores signal and density state for the real-time monitoring dashboard.",
        },
        {
          label: "Validation",
          body: "A backend test suite covers the service layer. The current result is 78 tests, 76 passing, 0 failures.",
        },
      ],
      results: [
        "Vehicle detection and per-approach density estimation run as one pipeline.",
        "Adaptive green allocation is driven by estimated demand rather than a fixed cycle.",
        "Emergency vehicle detection can preempt normal signal phases.",
        "The backend reports 78 tests, 76 passing and 0 failures.",
        "A monitoring dashboard reads persisted signal and density state from MongoDB.",
      ],
      resultMetric: { value: "78", label: "tests · 76 pass · 0 fail" },
      resultsLabel: "Backend validation",
      figureLabel: "Detection layer",
      caveat:
        "The Signal-IQ controller on this site is an interactive simulation of the control strategy. It does not connect to, or control, live traffic infrastructure.",
      improvements: [
        "Calibrate the density-to-green mapping against recorded approach data instead of hand-tuned holds.",
        "Add multi-object tracking so counts stay stable across frames and occlusions.",
        "Model real phase groups, including compatible movements and pedestrian intervals.",
        "Measure inference latency and throughput on target hardware, then make the controller's timing budget explicit.",
        "Evaluate the detector on night, rain and occlusion-heavy clips, and report precision and recall.",
      ],
      meta: {
        role: "Applied AI system",
        status: "Prototype · backend validated",
        scope: "Detection → signal → dashboard",
        platform: "FastAPI · MongoDB",
      },
    },
  },
  {
    slug: "kisan-saathi",
    index: "02",
    name: "Kisan Saathi",
    subtitle: "AI Crop Disease Detection Platform",
    discipline: "Applied ML / product engineering",
    problem:
      "Crop disease diagnosis should be fast enough to use in a field, not buried behind a lab workflow.",
    summary:
      "Mobile-first agricultural platform combining AI-powered crop disease identification with intelligent farming assistance.",
    stack: ["Python", "FastAPI", "PyTorch", "Next.js", "MongoDB"],
    highlights: [
      "Crop image upload",
      "Image-processing workflows",
      "Disease prediction through FastAPI and PyTorch",
      "MongoDB integration",
      "Agricultural assistance interface",
      "EfficientNet-B0 exploration",
      "PlantVillage and PlantDoc transfer-learning experiments",
    ],
    metric: { value: "CNN", label: "PyTorch classification pipeline" },
    visual: "disease",
    caseStudy: {
      context: [
        "Kisan Saathi started from a field constraint: a farmer can photograph an affected leaf long before they can reach an agronomist. The useful product is not a classifier in isolation but a path from image capture to a readable diagnosis and a next step.",
        "The platform pairs a PyTorch image classifier behind FastAPI with a mobile-first Next.js interface and MongoDB persistence. The classification work explored EfficientNet-B0 with transfer learning on PlantVillage and PlantDoc.",
      ],
      problem: [
        "Crop disease identification is time-sensitive and visual. Symptoms progress, and a delayed diagnosis can cost a season. A workflow that needs a desktop, a clean lab image, or an expert to interpret the output does not fit how the decision is actually made.",
        "The design problem was therefore end to end: capture a usable image, return a prediction quickly, and present it as assistance rather than a verdict.",
      ],
      constraints: [
        "Field images arrive with clutter, mixed light and more than one leaf; clean lab photographs do not represent that distribution.",
        "The classifier has to sit behind a service and serve a mobile client, so response size and latency are part of the design.",
        "Labelled data is limited, which makes transfer learning the realistic path rather than training from scratch.",
        "A class index is not a diagnosis; the output has to be legible to someone who is not a plant pathologist.",
        "PlantVillage and PlantDoc differ in setting and label coverage, so the two datasets are not interchangeable.",
      ],
      architecture: {
        caption:
          "An image moves from capture to preprocessing, classification and guidance. MongoDB keeps each result available to the assistance interface.",
        nodes: [
          {
            label: "Capture / upload",
            detail: "A farmer photographs the affected crop from a phone.",
            tag: "Input",
          },
          {
            label: "Preprocess",
            detail: "The image is prepared to the classifier's input contract.",
            tag: "Image",
          },
          {
            label: "PyTorch classifier",
            detail: "EfficientNet-B0 explored with transfer learning on two datasets.",
            tag: "Model",
          },
          {
            label: "FastAPI prediction",
            detail: "The model sits behind a typed prediction service.",
            tag: "Service",
          },
          {
            label: "Guidance + history",
            detail: "Results are stored in MongoDB and paired with next-step assistance.",
            tag: "Product",
          },
        ],
      },
      decisions: [
        {
          title: "Build from the field workflow inward",
          body: "The build order followed the user path — upload, processed image, prediction, guidance — before adding model depth. Each stage had to work in a mobile browser. This kept the classifier honest about the input it would actually receive instead of tuning to a benchmark that never reaches the product.",
          tradeoff:
            "A model-first build reaches a dataset score faster and can leave interface problems hidden until late. The workflow-first order slowed experimentation but forced capture and presentation constraints into the design.",
        },
        {
          title: "Transfer learning across two datasets",
          body: "EfficientNet-B0 was explored with transfer learning rather than a classifier trained from scratch. PlantVillage supplied clean, controlled images; PlantDoc added field-like examples. Using both forced the question of how far a lab-trained model travels outside the lab.",
          tradeoff:
            "PlantVillage is visually generous and can inflate confidence. PlantDoc is closer to field conditions but smaller and noisier. Neither dataset alone matches a farmer's camera.",
        },
        {
          title: "Keep inference behind a service boundary",
          body: "FastAPI wraps the PyTorch model so the client never embeds the classifier. The interface can evolve independently, and prediction requests have one contract to test. MongoDB stores the result history behind the assistance view.",
          tradeoff:
            "The service hop adds latency and a network dependency. On-device inference would remove both, at the cost of shipping and updating a model per device.",
        },
      ],
      tradeoffs: [
        {
          label: "Lab accuracy vs. field robustness",
          body: "Clean dataset images reward a model that may not generalise to a phone photo in poor light. Field performance has to be measured on field images, not inferred from a public benchmark.",
        },
        {
          label: "Coverage vs. confidence",
          body: "Wider class coverage catches more conditions but increases confusion between visually similar diseases. A narrower model can sound decisive without being more correct.",
        },
        {
          label: "Guidance vs. overreach",
          body: "The interface is written as assistance, not prescription. That keeps the farmer in the decision, but limits how specific the next-step advice can be.",
        },
        {
          label: "Hosted model vs. offline use",
          body: "A hosted model is easy to update and keeps the client light. It also means the tool stops working when connectivity does.",
        },
      ],
      implementation: [
        {
          label: "Capture",
          body: "Crop image upload is the entry point. The interface is built mobile-first for use in a field rather than at a desk.",
        },
        {
          label: "Image processing",
          body: "Uploaded images are prepared for the classifier's expected input before inference.",
        },
        {
          label: "Classification",
          body: "A PyTorch model returns a disease class. EfficientNet-B0 transfer-learning experiments used PlantVillage and PlantDoc data.",
        },
        {
          label: "Prediction service",
          body: "FastAPI exposes prediction to the client and forms the boundary between model and product.",
        },
        {
          label: "Assistance and persistence",
          body: "MongoDB stores results, and the agricultural assistance interface presents the prediction with guidance.",
        },
      ],
      results: [
        "A mobile-first capture and upload flow for crop images.",
        "Image processing and PyTorch classification served through FastAPI.",
        "Transfer-learning experiments with EfficientNet-B0 on PlantVillage and PlantDoc.",
        "MongoDB-backed result history behind the assistance interface.",
        "An interface that presents a prediction as guidance, not a final verdict.",
      ],
      resultMetric: { value: "02", label: "public datasets · PlantVillage + PlantDoc" },
      resultsLabel: "Dataset base",
      figureLabel: "Analysis view",
      caveat:
        "No field accuracy figure is claimed. Performance on a public dataset does not establish how the classifier behaves on a farmer's camera in real conditions.",
      improvements: [
        "Validate on field images collected across crops, devices and lighting.",
        "Add a confidence threshold and a fallback that asks for a better photo.",
        "Distinguish disease severity, not only the class label.",
        "Support offline capture with deferred prediction.",
        "Localise guidance into the languages the user actually reads.",
      ],
      meta: {
        role: "Applied ML + product",
        status: "Prototype · model service",
        scope: "Capture → classify → guide",
        platform: "Next.js · FastAPI · MongoDB",
      },
    },
  },
  {
    slug: "ai-research-agent",
    index: "03",
    name: "AI Research Agent",
    subtitle: "Generative AI Research Automation",
    discipline: "Generative AI / agentic workflows",
    problem:
      "Research work loses time moving information between tools instead of synthesising it.",
    summary:
      "Prototype developed during the HCL × GUVI hackathon to automate information retrieval, processing and organisation across a research workflow.",
    stack: ["Generative AI", "Research automation", "AI agents"],
    highlights: [
      "Information retrieval",
      "Information processing",
      "Research organisation",
      "Streamlined research workflows",
    ],
    metric: { value: "4", label: "stages from retrieval to output" },
    visual: "agent",
    caseStudy: {
      context: [
        "The AI Research Agent was built as a prototype during the HCL × GUVI hackathon. The starting observation was simple: research time disappears into moving material between tools — collecting sources, extracting what matters, then rewriting it into a structure someone can use.",
        "The prototype compresses that loop into four stages, from retrieval to a structured output, and treats research as a workflow to be operated rather than a single prompt to be answered.",
      ],
      problem: [
        "Research is a sequence of small transformations: find material, decide what is relevant, group it, and turn it into a brief. Each handoff costs attention, and the logic of the work is lost between tabs.",
        "A single generative response hides that sequence. The prototype had to make each stage explicit enough to inspect, while still producing an output that is immediately usable.",
      ],
      constraints: [
        "A hackathon timebox limited the scope to a working flow rather than a production system.",
        "Retrieval and synthesis fail in different ways; conflating them makes an error hard to locate.",
        "The output has to stay traceable to retrieved material instead of merely sounding plausible.",
        "The interface has to remain usable while the workflow runs asynchronously.",
        "There was no production traffic or benchmark to lean on, so claims had to stay qualitative.",
      ],
      architecture: {
        caption:
          "A research task enters the workflow, material is retrieved and processed, findings are organised, and the run returns a structured brief.",
        nodes: [
          {
            label: "Retrieval",
            detail: "Source material is collected for the research task.",
            tag: "Retrieve",
          },
          {
            label: "Processing",
            detail: "Retrieved material is extracted, filtered and condensed.",
            tag: "Process",
          },
          {
            label: "Organisation",
            detail: "Findings are grouped into a structure that supports a brief.",
            tag: "Organise",
          },
          {
            label: "Output",
            detail: "The run returns an organised research brief.",
            tag: "Output",
          },
        ],
      },
      decisions: [
        {
          title: "Stage the workflow instead of one monolithic prompt",
          body: "A single prompt that retrieves, judges and writes hides where an error entered. Splitting the prototype into explicit stages makes each handoff visible and lets one stage change without rewriting the whole flow.",
          tradeoff:
            "More stages mean more transitions, more latency and more places to handle failure. A monolithic prompt is easier to ship but much harder to diagnose.",
        },
        {
          title: "Organise before writing the brief",
          body: "The output stage receives grouped findings rather than raw retrieval. Structuring first keeps the final brief consistent and makes omissions visible: a missing section is easier to spot than a fluent paragraph that quietly skipped a source.",
          tradeoff:
            "A fixed structure can flatten nuance and forces material into categories that may not fit. It also makes the output feel more complete than the underlying retrieval.",
        },
        {
          title: "Keep the output inspectable",
          body: "The brief keeps the retrieval and organisation trail visible alongside the prose. For research work, a plausible answer without its trail is hard to trust, so the prototype treats structure as part of the deliverable rather than scaffolding to hide.",
          tradeoff:
            "Showing the machinery makes the output longer and less polished. A cleaner single answer would read better but ask the reader to accept more on faith.",
        },
      ],
      tradeoffs: [
        {
          label: "Automation vs. source fidelity",
          body: "Faster synthesis compresses material, and compression can drop the qualification that made a finding true.",
        },
        {
          label: "Structure vs. flexibility",
          body: "A repeatable brief shape is easy to scan and compare. It also constrains questions that do not fit the template.",
        },
        {
          label: "Speed vs. verification",
          body: "Fewer stages return sooner. Each removed checkpoint also removes a place where a bad retrieval can be caught.",
        },
        {
          label: "Prototype scope vs. production behaviour",
          body: "A hackathon build can prove a workflow. It cannot establish reliability under real traffic, cost or failure.",
        },
      ],
      implementation: [
        {
          label: "Retrieval",
          body: "The first stage collects source material for the task and keeps it associated with the run.",
        },
        {
          label: "Processing",
          body: "Retrieved material is extracted, filtered and condensed before it reaches the output.",
        },
        {
          label: "Organisation",
          body: "Findings are grouped into a structure that mirrors the sections of a research brief.",
        },
        {
          label: "Output",
          body: "The final stage assembles the organised material into a readable result.",
        },
        {
          label: "Scope",
          body: "Built and demonstrated as a prototype during the HCL × GUVI hackathon; no production integration is claimed.",
        },
      ],
      results: [
        "A four-stage workflow from retrieval to a structured research output.",
        "Retrieval, processing and organisation treated as separate, inspectable steps.",
        "An output shaped as a brief rather than an unstructured chat response.",
        "A working prototype built during the HCL × GUVI hackathon.",
        "No accuracy, time-saving or deployment metric is claimed.",
      ],
      resultMetric: { value: "04", label: "stages · retrieval → output" },
      resultsLabel: "Workflow",
      figureLabel: "Workflow view",
      caveat:
        "This is a hackathon prototype, not a deployed research product. It has no published accuracy or time-saving benchmark, and the workflow has not been evaluated on production research traffic.",
      improvements: [
        "Add source-level citations to every organised finding.",
        "Build a small evaluation set with known answers to test retrieval quality.",
        "Expose stage-level retries so a failed retrieval does not restart the run.",
        "Add export formats for the brief and its sources.",
        "Measure latency and model cost per run before extending scope.",
      ],
      meta: {
        role: "Hackathon prototype",
        status: "Prototype · HCL × GUVI",
        scope: "Retrieval → brief",
        platform: "Agent workflow",
      },
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getOtherProjects(slug: string): Project[] {
  return projects.filter((project) => project.slug !== slug);
}
