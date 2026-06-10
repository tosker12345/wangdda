
import { serviceDictionary } from "akanjs/dictionary";

import type { ZcxvsdfEndpoint } from "./zcxvsdf.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<ZcxvsdfEndpoint>((fn) => ({}))
  .translate({});
