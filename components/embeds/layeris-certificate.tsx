import styles from "./layeris.module.css";

const base = "/media/layeris/";

/**
 * The 2019 award certificate. The large image is a cleaned-up copy (Nano Banana 3) of a phone photo; the photo itself
 * sits beside it, small, and opens full size.
 */
export function Certificate() {
  return (
    <div className={styles.certificate}>
      <img
        className={styles.certificateMain}
        src={`${base}certificate.webp`}
        alt="The award certificate (상장): Gold Prize in the general division of the 2019 Open Source Software Developer Competition, to Ye Joo Park of the team 내맘속 도수석님 for the Python image processing library Layer.is, from the President of NIPA, 4 December 2019."
        width={1200}
        height={1600}
        loading="lazy"
        decoding="async"
      />
      <figure className={styles.certificateOriginal}>
        <a href={`${base}certificate-photo.webp`} target="_blank" rel="noopener">
          <img
            src={`${base}certificate-photo-thumb.webp`}
            alt="The original photo of the certificate, taken at a slight angle with glare and a shadow across it"
            width={300}
            height={400}
            loading="lazy"
            decoding="async"
          />
        </a>
        <figcaption>The original photo. The certificate shown was cleaned up from it using Nano Banana 3.</figcaption>
      </figure>
    </div>
  );
}
