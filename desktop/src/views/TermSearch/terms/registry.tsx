// Re-export query functions from registry-core
export { getTermComponent, getTermComponentOrFallback } from "./registry-core";

// Import all component modules to trigger registration
// These side-effect imports must NOT reference this file to avoid circular deps

// General components
import "./components/general/button";
import "./components/general/input";
import "./components/general/select";
import "./components/general/radio";
import "./components/general/checkbox";
import "./components/general/switch";
import "./components/general/upload";
import "./components/general/dropdown";
import "./components/general/slider";

// Navigation components
import "./components/navigation/navbar";
import "./components/navigation/tabs";
import "./components/navigation/steps";
import "./components/navigation/breadcrumb";
import "./components/navigation/menu";
import "./components/navigation/drawer";
import "./components/navigation/sidebar";
import "./components/navigation/pagination";

// Feedback components
import "./components/feedback/modal";
import "./components/feedback/toast";
import "./components/feedback/alert";
import "./components/feedback/message";
import "./components/feedback/loading";
import "./components/feedback/skeleton";
import "./components/feedback/empty";
import "./components/feedback/result";

// Data display components
import "./components/data/table";
import "./components/data/list";
import "./components/data/tree";
import "./components/data/timeline";
import "./components/data/calendar";
import "./components/data/avatar";
import "./components/data/statistic";
import "./components/data/card";

// Chart components
import "./components/charts/linechart";
import "./components/charts/barchart";
import "./components/charts/piechart";
import "./components/charts/radarchart";
import "./components/charts/scatterchart";
import "./components/charts/heatmap";
import "./components/charts/gaugechart";
import "./components/charts/funnelchart";

// Visual style components
import "./components/visual/shadow";
import "./components/visual/gradient";
import "./components/visual/glassmorphism";
import "./components/visual/border";
import "./components/visual/typography";
import "./components/visual/animation";
import "./components/visual/spacing";
import "./components/visual/color";
import "./components/visual/scrollbar";

// Bulk-register fine-grained term componentIds mapped to existing generic components
import "./bulk-register";
