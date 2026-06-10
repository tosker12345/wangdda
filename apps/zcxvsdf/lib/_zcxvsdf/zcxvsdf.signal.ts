
import { endpoint, internal } from "akanjs/signal";

import * as srv from "../srv";

export class ZcxvsdfInternal extends internal(srv.zcxvsdf, () => ({})) {}

export class ZcxvsdfEndpoint extends endpoint(srv.zcxvsdf, () => ({})) {}
  