import React from 'react'
import imageMeta from '../generated/image-meta.json'

type Size = { width: number; height: number }

const meta = imageMeta as Record<string, Size>

type OptimizedImageProps = Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'width' | 'height'
> & {
  src: string
  width?: number
  height?: number
}

function barePath(src: string) {
  return src.replace(/\.(png|jpe?g|webp|avif)$/i, '')
}

export function OptimizedImage({
  src,
  alt = '',
  width,
  height,
  loading = 'lazy',
  decoding = 'async',
  ...rest
}: OptimizedImageProps) {
  if (/\.svg$/i.test(src)) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        {...rest}
      />
    )
  }

  const bare = barePath(src)
  const size = meta[bare]
  const w = width ?? size?.width
  const h = height ?? size?.height

  return (
    <picture>
      <source srcSet={`${bare}.avif`} type="image/avif" />
      <source srcSet={`${bare}.webp`} type="image/webp" />
      <img
        src={`${bare}.webp`}
        alt={alt}
        width={w}
        height={h}
        loading={loading}
        decoding={decoding}
        {...rest}
      />
    </picture>
  )
}
