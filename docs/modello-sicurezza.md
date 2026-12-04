# Modello di sicurezza minimo

Versione 1 · 4 dicembre 2026 · Fase 0

Tre domande: cosa proteggiamo, da chi, come. Si parte da misure semplici e si alzano le difese man mano che arrivano i dati più delicati.

## 1. Cosa proteggiamo

| Dato | Quanto è delicato |
|---|---|
| Salute, diario, umore | Alto: è la mia vita privata |
| Movimenti, saldi, investimenti | Molto alto |
| Token delle API bancarie (futuro) | Critico: danno accesso ai conti |
| Password dell'app | Critico |
| Backup | Come i dati che contengono |
| Codice sorgente | Basso, ma non deve contenere segreti |

## 2. Da cosa ci proteggiamo

1. **Furto o perdita del portatile** (o del telefono).
2. **Malware** sul portatile.
3. **Accessi dalla rete** (Wi-Fi pubblici, internet).
4. **Segreti pubblicati per errore** su GitHub.
5. **Perdita di dati** (guasto, errore, cancellazione).
6. **Librerie compromesse** (dipendenze).

Non ci proteggiamo da attacchi di livello statale: è un progetto personale e il rischio è accettato.

## 3. Misure e quando arrivano

| Misura | Protegge da | Fase |
|---|---|---|
| Disco cifrato (BitLocker / crittografia dispositivo), password di Windows e blocco automatico | Furto del portatile | Prima della Fase 1 |
| Autenticazione a due fattori (2FA) su GitHub, email e Tailscale | Furto di account | Prima della Fase 1 |
| Repository GitHub privato, `.env` fuori da Git, nessun segreto nel codice | Segreti pubblicati | Fase 1 |
| Il server ascolta solo su `localhost` finché non c'è Tailscale | Accessi dalla rete | Fase 1 |
| Validazione di ogni dato in ingresso (Zod); query tramite Prisma | Dati malevoli, SQL injection | Dalla Fase 1 |
| Backup automatico + prova di ripristino (regola 3-2-1) | Perdita di dati | Fase 1, poi Fase 9 |
| Login con password protetta da hash (argon2) | Accessi non autorizzati | Fase 2 |
| Tailscale, nessuna porta aperta sul router, HTTPS | Accessi dalla rete | Fase 4 |
| Cifratura dei campi sensibili e dei backup | Furto dei dati o del file | Fase 9 |
| API bancarie in sola lettura, token cifrati, rinnovo del consenso | Abuso dei conti | Fase 10 |
| Aggiornamento delle dipendenze (`npm audit`, Dependabot) | Librerie compromesse | Sempre |
| Log senza dati sensibili | Fughe di dati nei log | Sempre |

## 4. Regole d'oro

1. **Nessun segreto in Git.** Se un segreto finisce su Git, si considera compromesso e si cambia subito: cancellarlo dopo non basta, resta nella storia.
2. **Nessun dato bancario reale prima della Fase 9.** Fino ad allora si usano dati finti.
3. **Solo lettura** sulle API bancarie: mai permessi di pagamento.
4. **Nessuna porta aperta sul router.** L'accesso da remoto passa solo da Tailscale.
5. **Un backup non provato non è un backup.**

## 5. Rischi accettati

- Il portatile non è sempre acceso: il telefono vede i dati solo quando è acceso e connesso.
- Un solo utente e nessun audit di sicurezza professionale.

## 6. Checklist da fare adesso

- [ ] Il disco è cifrato (su Windows 11 Home: Impostazioni, Privacy e sicurezza, Crittografia dispositivo; su Pro: Gestisci BitLocker).
- [ ] La chiave di ripristino è salvata fuori dal portatile.
- [ ] L'accesso a Windows ha una password o un PIN e il blocco automatico dello schermo.
- [ ] La 2FA è attiva su GitHub.
- [ ] Windows e Microsoft Defender sono aggiornati e attivi.
