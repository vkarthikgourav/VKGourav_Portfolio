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
    flow: ["Agents", "gRPC (batches, retries)", "Central server", "JSONL storage"], challenge: "", learned: "" },
  { slug: "gopulse", name: "GoPulse", kind: "Developer tools", color: "#E8916B",
    text: "A concurrent website monitoring CLI built with Go.",
    stack: ["Go", "Goroutines", "Channels", "Worker pools", "HTTP"], repo: "/GoPulse", demo: "",
    flow: ["URL list", "Worker pool", "HTTP checks", "CLI report"], challenge: "", learned: "" },
  { slug: "cellinsight", name: "CellInsight", kind: "Computer vision", color: "#4FB39A",
    text: "White blood cell image classification using ResNet18.",
    stack: ["Python", "PyTorch", "ResNet18", "Streamlit"], repo: "/Cell_Insight", demo: "",
    flow: ["Cell image", "ResNet18", "Predicted class", "Streamlit UI"], challenge: "", learned: "" },
  { slug: "fakenewsbot", name: "FakeNewsBot", kind: "AI application", color: "#C98BB9",
    text: "A fake news detection app with a Node.js and Python architecture. Its results can be wrong.",
    stack: ["Node.js", "Express", "FastAPI", "Redis", "Twilio"], repo: "/FakeNewsBot", demo: "",
    flow: ["Twilio message", "Express", "FastAPI model", "Reply"], challenge: "", learned: "" },
];
