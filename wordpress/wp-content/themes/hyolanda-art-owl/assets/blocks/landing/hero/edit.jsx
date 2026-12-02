const {
  InspectorControls,
  InnerBlocks,
  MediaUpload,
  MediaUploadCheck,
  useBlockProps,
  useSettings,
} = wp.blockEditor;
const { Button, PanelBody, SelectControl } = wp.components;
const { Fragment } = wp.element;

import {
  getColorValue,
  getPaletteOptions,
  normalizePresets,
} from '@utils/block-presets';
const ALLOWED_BLOCKS = [
  'core/paragraph',
  'core/heading',
  'core/buttons',
  'core/button',
];
const BACKGROUND_POSITIONS = [
  { label: 'Center Center', value: 'center center' },
  { label: 'Center Top', value: 'center top' },
  { label: 'Center Bottom', value: 'center bottom' },
  { label: 'Left Center', value: 'left center' },
  { label: 'Right Center', value: 'right center' },
];

export default function Edit({ attributes, setAttributes }) {
  const { backgroundType, backgroundColor, backgroundImageUrl, backgroundPosition } =
    attributes;

  const [rawPalette] = useSettings('color.palette');

  const palette = normalizePresets(rawPalette);

  const blockProps = useBlockProps({
    className: [
      'landing-hero',
      backgroundType === 'image' && backgroundImageUrl
        ? 'landing-hero--has-image'
        : '',
    ]
      .filter(Boolean)
      .join(' '),
    style: {
      backgroundColor:
        backgroundType === 'color'
          ? getColorValue(backgroundColor, palette)
          : undefined,
      backgroundImage:
        backgroundType === 'image' && backgroundImageUrl
          ? `url("${backgroundImageUrl}")`
          : undefined,
      backgroundPosition:
        backgroundType === 'image' ? backgroundPosition : undefined,
    },
  });

  return (
    <Fragment>
      <InspectorControls>
        <PanelBody title="Background" initialOpen={false}>
          <SelectControl
            label="Background type"
            value={backgroundType}
            options={[
              { label: 'Solid color', value: 'color' },
              { label: 'Image', value: 'image' },
            ]}
            onChange={(value) => setAttributes({ backgroundType: value })}
          />

          {backgroundType === 'color' && (
            <SelectControl
              label="Background color"
              value={backgroundColor}
              options={getPaletteOptions(palette)}
              onChange={(value) => setAttributes({ backgroundColor: value })}
            />
          )}

          {backgroundType === 'image' && (
            <Fragment>
              <SelectControl
                label="Image position"
                value={backgroundPosition}
                options={BACKGROUND_POSITIONS}
                onChange={(value) =>
                  setAttributes({
                    backgroundPosition: value,
                  })
                }
              />
              <MediaUploadCheck>
                <MediaUpload
                  onSelect={(media) =>
                    setAttributes({
                      backgroundImageId: media.id,
                      backgroundImageUrl: media.url,
                    })
                  }
                  allowedTypes={['image']}
                  value={attributes.backgroundImageId}
                  render={({ open }) => (
                    <div className="landing-hero__media-control">
                      {backgroundImageUrl && (
                        <img
                          src={backgroundImageUrl}
                          alt=""
                          className="landing-hero__media-preview"
                        />
                      )}

                      <Button variant="secondary" onClick={open}>
                        {backgroundImageUrl ? 'Replace image' : 'Select image'}
                      </Button>

                      {backgroundImageUrl && (
                        <Button
                          variant="link"
                          isDestructive
                          onClick={() =>
                            setAttributes({
                              backgroundImageId: 0,
                              backgroundImageUrl: '',
                            })
                          }
                        >
                          Remove image
                        </Button>
                      )}
                    </div>
                  )}
                />
              </MediaUploadCheck>
            </Fragment>
          )}
        </PanelBody>
      </InspectorControls>

      <section {...blockProps}>
        <div className="landing-hero__content">
          <InnerBlocks
            allowedBlocks={ALLOWED_BLOCKS}
            template={[
              ['core/paragraph', { placeholder: 'Add a subtitle...' }],
              ['core/heading', { level: 1, placeholder: 'Add a title...' }],
            ]}
          />
        </div>
      </section>
    </Fragment>
  );
}
