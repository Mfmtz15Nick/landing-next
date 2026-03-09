import styles from "./Technologies.module.css";

const technologies = [
  {
    name: "Kali Linux",
    category: "Pentesting OS",
    icon: "◈",
    description: "Distribución de referencia para pruebas de penetración y auditorías de seguridad.",
  },
  {
    name: "Metasploit",
    category: "Exploit Framework",
    icon: "⬡",
    description: "Framework avanzado para desarrollo y ejecución de exploits en entornos controlados.",
  },
  {
    name: "Wireshark",
    category: "Análisis de red",
    icon: "◎",
    description: "Captura y análisis de tráfico de red en tiempo real para detección de anomalías.",
  },
  {
    name: "Nmap",
    category: "Escaneo de red",
    icon: "◇",
    description: "Descubrimiento de hosts y mapeo de puertos para evaluación de superficie de ataque.",
  },
  {
    name: "Burp Suite",
    category: "Web Security",
    icon: "⬢",
    description: "Plataforma integral para pruebas de seguridad en aplicaciones web.",
  },
  {
    name: "SIEM / Splunk",
    category: "Monitoreo",
    icon: "◉",
    description: "Correlación de eventos y detección de amenazas en tiempo real con inteligencia de logs.",
  },
];

export default function Technologies() {
  return (
    <section className={styles.section} id="tecnologias">
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.label}>Stack técnico</span>
          <h2 className={styles.title}>Tecnologías que usamos</h2>
          <p className={styles.subtitle}>
            Herramientas de clase mundial que conforman nuestro arsenal de seguridad.
          </p>
        </header>

        <ul className={styles.grid}>
          {technologies.map((tech) => (
            <li key={tech.name} className={styles.card}>
              <div className={styles.cardIcon}>{tech.icon}</div>
              <div className={styles.cardBody}>
                <span className={styles.cardCategory}>{tech.category}</span>
                <h3 className={styles.cardName}>{tech.name}</h3>
                <p className={styles.cardDescription}>{tech.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
