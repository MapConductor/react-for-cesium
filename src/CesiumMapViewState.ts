import { useState } from 'react';
import {
  CesiumMapViewState,
  type CesiumMapViewStateInterface,
  type CesiumMapViewStateParams,
} from '@mapconductor/js-for-cesium';

// The view state itself lives in @mapconductor/js-for-cesium, shared with
// vue-for-cesium. Only the React hook stays here.
export { CesiumMapViewState };
export type { CesiumMapViewStateInterface, CesiumMapViewStateParams };

export function useCesiumMapViewState(params: CesiumMapViewStateParams = {}): CesiumMapViewStateInterface {
  const [state] = useState(() => new CesiumMapViewState(params)); return state;
}
