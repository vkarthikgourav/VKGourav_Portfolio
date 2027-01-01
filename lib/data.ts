export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  name: "Karthik Gourav Visinigiri",
  email: "vkg.karthik.gourav@gmail.com",
  github: "https://github.com/vkarthikgourav",
  linkedin: "https://www.linkedin.com/in/karthik-gourav-visinigiri/",
};
// Add future projects here. Fill "challenge" and "learned" in your own words.
export const projects = [
  { slug: "loggrid", name: "LogGrid", kind: "Distributed systems", color: "#8B74D1",
    text: "Collects logs from different machines and processes them centrally.",
    stack: ["Go", "gRPC", "Protocol Buffers", "Goroutines", "Channels"], repo: "/LogGrid", demo: "",
    flow: ["Agents", "gRPC (batches, retries)", "Central server", "JSONL storage"], challenge: "Following a log file that keeps changing. The agent tracks a byte offset, waits for a newline before sending a partial line, and starts again if the file is truncated. Failed batches are retried up to three times with a timeout and exponential backoff.", learned: "Reliable delivery is harder than sending data. Retries, timeouts and shutdown need to be designed together, and resending a batch can create duplicates, which I would handle next." },
  { slug: "gopulse", name: "GoPulse", kind: "Developer tools", color: "#E8916B",
    text: "A concurrent website monitoring CLI built with Go.",
    stack: ["Go", "Goroutines", "Channels", "Worker pools", "HTTP"], repo: "/GoPulse", demo: "",
    flow: ["URL list", "Worker pool", "HTTP checks", "CLI report"], challenge: "Checking many websites at once without letting a slow one hold everything up. A worker pool shares the URLs over channels, each request has a five-second timeout and one retry, and Ctrl+C cancels work through context.", learned: "How goroutines, channels, WaitGroups and context fit together, and why it matters who reads from a channel and when it gets closed." },
  { slug: "cellinsight", name: "CellInsight", kind: "Computer vision", color: "#4FB39A",
    text: "White blood cell image classification using ResNet18.",
    stack: ["Python", "PyTorch", "ResNet18", "Streamlit"], repo: "/Cell_Insight", demo: "",
    flow: ["Cell image", "ResNet18", "Predicted class", "Streamlit UI"], challenge: "Classifying four similar-looking white blood cell types by adapting a ResNet18 pre-trained on ImageNet, then making the model usable through a Streamlit upload page.", learned: "Transfer learning gives a strong starting point, and accuracy should be read with macro F1. The model reached 87.45% test accuracy and 0.88 macro F1." },
  { slug: "fakenewsbot", name: "FakeNewsBot", kind: "AI application", color: "#C98BB9",
    text: "A fake news detection app with a Node.js and Python architecture. Its results can be wrong.",
    stack: ["Node.js", "Express", "FastAPI", "Redis", "Twilio"], repo: "/FakeNewsBot", demo: "",
    flow: ["Twilio message", "Express", "FastAPI model", "Reply"], challenge: "Matching a message to known false claims even when the wording differs. The service compares sentence embeddings from all-MiniLM-L6-v2 with false claims in the LIAR dataset, using a similarity threshold of 0.40.", learned: "Similarity is not proof. A close match can still be wrong, and an unmatched claim is not necessarily true. Splitting the app into Node.js and Python services also taught me to design the interface between them." },
];
