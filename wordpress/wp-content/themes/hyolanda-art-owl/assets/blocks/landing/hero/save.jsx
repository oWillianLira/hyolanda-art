const { RichText, useBlockProps } = wp.blockEditor;

import { getColorClass, getFontClass } from '@utils/block-presets';

export default function Save({ attributes }) {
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

  const blockProps = useBlockProps.save({
    className: [
      'landing-hero',
      backgroundType === 'image' && backgroundImageUrl
        ? 'landing-hero--has-image'
        : '',
      backgroundType === 'color' ? getColorClass(backgroundColor, 'background') : '',
    ]
      .filter(Boolean)
      .join(' '),
    style: {
      backgroundImage:
        backgroundType === 'image' && backgroundImageUrl
          ? `url("${backgroundImageUrl}")`
          : undefined,
      backgroundPosition:
        backgroundType === 'image' ? backgroundPosition : undefined,
    },
  });

  return (
    <section {...blockProps}>
      <div className="landing-hero__content">
        <RichText.Content
          tagName="p"
          className={[
            'landing-hero__subtitle',
            getColorClass(subtitleColor),
            getFontClass(subtitleFontFamily),
          ]
            .filter(Boolean)
            .join(' ')}
          value={subtitle}
        />

        <RichText.Content
          tagName="h1"
          className={[
            'landing-hero__title',
            getColorClass(titleColor),
            getFontClass(titleFontFamily),
          ]
            .filter(Boolean)
            .join(' ')}
          value={title}
        />
      </div>
    </section>
  );
}
