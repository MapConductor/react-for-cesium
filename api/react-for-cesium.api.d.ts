import { CesiumMapViewStateParams, CesiumMapViewStateInterface } from '@mapconductor/js-for-cesium';
export { CesiumActualCircle, CesiumActualGroundImage, CesiumActualMarker, CesiumActualPolygon, CesiumActualPolyline, CesiumActualRasterLayer, CesiumCircleController, CesiumCircleOverlayRenderer, CesiumConfig, CesiumDesign, CesiumDesignParams, CesiumGroundImageController, CesiumGroundImageOverlayRenderer, CesiumMapDesignType, CesiumMapProvider, CesiumMapViewController, CesiumMapViewHolder, CesiumMapViewState, CesiumMapViewStateInterface, CesiumMapViewStateParams, CesiumMarkerController, CesiumMarkerRenderer, CesiumMarkerRendererInterface, CesiumPolygonController, CesiumPolygonOverlayRenderer, CesiumPolylineController, CesiumPolylineOverlayRenderer, CesiumProvider, CesiumRasterLayerController, CesiumRasterLayerOverlayRenderer, ZoomAltitudeConverter, ZoomAltitudeViewportSize } from '@mapconductor/js-for-cesium';
import * as react from 'react';
import { CSSProperties, ReactNode } from 'react';
import { Viewer } from 'cesium';
import { MapViewBaseProps, MarkerTilingOptions, PolylineTilingOptions, CircleTilingOptions, GeoRectBounds } from '@mapconductor/js-sdk-core';

declare function useCesiumMapViewState(params?: CesiumMapViewStateParams): CesiumMapViewStateInterface;

interface CesiumMapViewProps extends MapViewBaseProps<CesiumMapViewStateInterface> {
    className?: string;
    containerStyle?: CSSProperties;
    options?: NonNullable<ConstructorParameters<typeof Viewer>[1]>;
    onError?: (error: Error) => void;
    children?: ReactNode;
    markerTilingOptions?: MarkerTilingOptions;
    /**
     * When to draw polylines as raster tiles ({@link PolylineTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the polylines are
     * handed to the map.
     */
    polylineTilingOptions?: PolylineTilingOptions;
    /**
     * When to draw circles as raster tiles ({@link CircleTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the circles are
     * handed to the map.
     */
    circleTilingOptions?: CircleTilingOptions;
    minZoom?: number;
    maxZoom?: number;
    /** Restricts panning/zooming so the viewport cannot leave this rectangle. */
    restrictBounds?: GeoRectBounds;
}

declare function CesiumMapView({ state, mapStyle, onStyleDiagnostics, onMapLoaded, onMapClick, onMapLongClick, onCameraMoveStart, onCameraMove, onCameraMoveEnd, className, containerStyle, options, onError, children, markerTilingOptions, polylineTilingOptions, circleTilingOptions, minZoom, maxZoom, restrictBounds, cameraRestriction }: CesiumMapViewProps): react.JSX.Element;

export { CesiumMapView, useCesiumMapViewState };
export type { CesiumMapViewProps };
