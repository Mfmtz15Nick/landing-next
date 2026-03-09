import styles from "./Banner.module.css";

export default function Banner() {
  return (
    <section className={styles.banner}>
      {/* Grid decorativo de fondo */}
      <div className={styles.grid} aria-hidden="true" />

      <div className={styles.content}>
        <span className={styles.badge}>Cibersecurity N</span>

        <h1 className={styles.headline}>
          Protección digital
          <br />
          <span className={styles.accent}>sin compromisos.</span>
        </h1>

        <p className={styles.subheadline}>
          Auditamos, protegemos y respondemos. Tu seguridad es nuestra misión.
        </p>

        <div className={styles.actions}>
          <a href="#contacto" className={styles.btnPrimary}>
            Habla con nosotros
          </a>
          <a href="#servicios" className={styles.btnGhost}>
            Ver servicios →
          </a>
        </div>
      </div>

      {/* Decoración lateral derecha */}
      <div className={styles.terminalBlock} aria-hidden="true">
        <div className={styles.terminalHeader}>
          <span />
          <span />
          <span />
        </div>
        <pre className={styles.terminalBody}>
          {`> iniciando análisis...
> escaneando puertos [████████] 100%
> vulnerabilidades detectadas: 0
> todo está bajo control :D
> estado: SISTEMA SEGURO ✓`}
        </pre>
      </div>
    </section>
  );
}
