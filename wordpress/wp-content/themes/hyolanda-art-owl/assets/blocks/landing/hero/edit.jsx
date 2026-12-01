const {
  InspectorControls,
  MediaUpload,
  MediaUploadCheck,
  RichText,
  useBlockProps,
  useSettings,
} = wp.blockEditor;
const { Button, PanelBody, SelectControl } = wp.components;
const { Fragment } = wp.element;

import {
  getColorClass,
  getColorValue,
  getFontClass,
  getFontFamilyOptions,
  getPaletteOptions,
  normalizePresets,
} from '@utils/block-presets';
const BACKGROUND_POSITIONS = [
  { label: 'Center Center', value: 'center center' },
  { label: 'Center Top', value: 'center top' },
  { label: 'Center Bottom', value: 'center bottom' },
  { label: 'Left Center', value: 'left center' },
  { label: 'Right Center', value: 'right center' },
];

export default function Edit({ attributes, setAttributes }) {
  const {
    title,
    subtitle,
    titleFontFamily,
    subtitleFontFamily,
    titleColor,
    subtitleColor,
    backgroundType,
    backgroundColor,
    backgroundImageUrl,
    backgroundPosition,
  } = attributes;

  const [rawPalette, rawFontFamilies] = useSettings(
    'color.palette',
    'typography.fontFamilies',
  );

  const palette = normalizePresets(rawPalette);
  const fontFamilies = normalizePresets(rawFontFamilies);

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
        <PanelBody title="Typography" initialOpen>
          <SelectControl
            label="Title font"
            value={titleFontFamily}
            options={getFontFamilyOptions(fontFamilies)}
            onChange={(value) => setAttributes({ titleFontFamily: value })}
          />

          <SelectControl
            label="Subtitle font"
            value={subtitleFontFamily}
            options={getFontFamilyOptions(fontFamilies)}
            onChange={(value) => setAttributes({ subtitleFontFamily: value })}
          />
        </PanelBody>

        <PanelBody title="Colors" initialOpen={false}>
          <SelectControl
            label="Title color"
            value={titleColor}
            options={getPaletteOptions(palette)}
            onChange={(value) => setAttributes({ titleColor: value })}
          />

          <SelectControl
            label="Subtitle color"
            value={subtitleColor}
            options={getPaletteOptions(palette)}
            onChange={(value) => setAttributes({ subtitleColor: value })}
          />
        </PanelBody>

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
          <RichText
            tagName="p"
            className={[
              'landing-hero__subtitle',
              getColorClass(subtitleColor),
              getFontClass(subtitleFontFamily),
            ]
              .filter(Boolean)
              .join(' ')}
            value={subtitle}
            onChange={(value) => setAttributes({ subtitle: value })}
            placeholder="Add a subtitle..."
          />

          <RichText
            tagName="h1"
            className={[
              'landing-hero__title',
              getColorClass(titleColor),
              getFontClass(titleFontFamily),
            ]
              .filter(Boolean)
              .join(' ')}
            value={title}
            onChange={(value) => setAttributes({ title: value })}
            placeholder="Add a title..."
            allowedFormats={['core/italic', 'core/bold', 'core/link']}
          />
        </div>
      </section>
    </Fragment>
  );
}
