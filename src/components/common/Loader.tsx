import { Loader2 } from "lucide-react";

const Loader = () => (
  <div className="flex items-center justify-center py-20">
    <Loader2 className="h-8 w-8 text-primary animate-spin" />
  </div>
);

export default Loader;
