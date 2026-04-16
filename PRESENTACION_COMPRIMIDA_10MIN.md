# PRESENTACIÓN COMPRIMIDA: SHOCK HEMORRÁGICO CON IA
## 10 minutos | 3 personas | 8 diapositivas

---

## **MOMENTO 1: EXORDIO (Gancho, Presentación y Tesis)**
*Duración: ~3 minutos | Persona 1*

### Diapositiva 1: PORTADA
**Título:** SHOCK HEMORRÁGICO
**Subtítulo:** Predicción temprana con inteligencia artificial

**Contenido (visual mínimo):**
- Logo Icesi
- Tutor: Ángela Villota Gómez
- Estudiantes: Cristian Botina, Juan Marín, Óscar Gómez
- Fundación Valle del Lili — Universidad Icesi, 2025

---

### Diapositiva 2: GANCHO + PROBLEMA + IMPORTANCIA (combinadas)
**Título:** ¿POR QUÉ ESTO IMPORTA? El Problema

**Contenido (4 bullets clave):**
- **Gancho:** "1 de cada 3 pacientes en cirugía mayor puede morir por shock hemorrágico si no se detecta a tiempo"
- **El problema:** Detección tardía por dependencia de experiencia humana, protocolos reactivos y variabilidad clínica
- **La consecuencia:** 30-40% de mortalidad postoperatoria evitable + complicaciones (falla multiorgánica, insuficiencia renal)
- **Nuestra tesis:** Desarrollamos un modelo de IA para detectar el riesgo **tempranamente**, integrando datos preoperatorios e intraoperatorios

---

## **MOMENTO 2: NARRATIO (Desarrollo de Ideas)**
*Duración: ~3.5 minutos | Persona 2*

### Diapositiva 3: OBJETIVO GENERAL + ENFOQUE
**Título:** ¿QUÉ PROPONE EL PROYECTO?

**Contenido (4 bullets clave):**
- **Objetivo:** Construir un modelo de ML que prediga tempranamente el riesgo de shock hemorrágico en cirugías mayores no cardiacas
- **Metodología:** CRISP-DM (minería de datos) + TRIPOD (modelos predictivos médicos) para rigor científico
- **Algoritmos testeados:** 7 modelos diferentes (XGBoost, CatBoost, Decision Tree, etc.)
- **Validación:** 4 fases experimentales iterativas (baseline → features → pruning → optimización)

---

### Diapositiva 4: ¿CÓMO SE ABORDÓ? DATASET + MÉTODO
**Título:** ENFOQUE METODOLÓGICO

**Contenido (4 bullets clave):**
- **Datos:** Variables preoperatorias (edad, comorbilidades, hemoglobina) + variables quirúrgicas del registro FVL
- **Limpieza rigurosa:** Manejo de datos faltantes, transformación y normalización según estándares TRIPOD
- **Validación:** Cross-validation estratificada para evitar sesgos, metricas clínicas (Sensibilidad, Especificidad, AUC-ROC)
- **Iteración:** 4 experimentos sucesivos mejorando arquitectura vs. baseline inicial

---

### Diapositiva 5: ¿QUÉ TECNOLOGÍA? ARQUITECTURA + PIPELINE
**Título:** ARQUITECTURA Y TECNOLOGÍA

**Contenido (4 bullets clave):**
- **Framework modular:** Sistema escalable que permite agregar variables y algoritmos sin rediseño
- **Múltiples algoritmos:** Tree-based (XGBoost, Decision Tree), gradient boosting (CatBoost), evaluación comparativa
- **Métricas clínicas:** Enfasis en Recall (86.5%) > precisión = detectar máximos casos de riesgo
- **Pipeline reproducible:** Código versionado, experimentos documentados, metodología transferible para próximos desarrollos

---

## **MOMENTO 3: DEMOSTRATIO (Resultados/Avances)**
*Duración: ~2 minutos | Persona 3*

### Diapositiva 6: AVANCES LOGRADOS
**Título:** RESULTADOS ACTUALES

**Contenido (4 bullets clave):**
- **Mejor modelo baseline (Exp 1):** CatBoost con AUC-ROC 0.6153
- **Mejor modelo optimizado (Exp 5):** XGBoost con AUC-ROC 0.6391 (+2.38% mejora)
- **Decision Tree mejorado:** De 0.5560 a 0.6227 AUC-ROC (+6.67%) manteniendo interpretabilidad clínica
- **Estado actual:** Arquitectura robusta completada; Recall 86.5% cumple prioridad clínica, pero limitación: dataset estático insuficiente

---

## **MOMENTO 4: EPÍLOGO (Síntesis sin ideas nuevas)**
*Duración: ~1 minuto | Persona 3*

### Diapositiva 7: CONCLUSIÓN + LIMITACIONES
**Título:** CONCLUSIONES Y VALOR REAL

**Contenido (4 bullets clave):**
- **Limitación honesta:** Dataset actual (solo variables estáticas preoperatorias) no permite predicción clínicamente robusta
- **Lo que SÍ logramos:** Arquitectura rigurosa, parametrizable, escalable; metodologías validadas (CRISP-DM + TRIPOD)
- **Valor de la infraestructura:** Framework modular listo para integrar datos temporales (signos vitales en tiempo real) en futuro
- **En síntesis:** No es un sistema operacional aún, pero es la **base fundamental robusta** para lograrlo cuando datos lo permitan

---

### Diapositiva 8: CIERRE + IMPACTO FUTURO
**Título:** SIGUIENTES PASOS Y PROYECCIÓN

**Contenido (3 bullets clave):**
- **Para mejora robusta:** Integrar series temporales continuas (FC, PA, SpO2) pre, intra y postquirúrgicas
- **Modelos escalables:** Preparados para LSTM/Transformers cuando se agreguen datos dinámicos
- **Impacto proyectado:** Cuando datos completos estén disponibles, este framework permitirá **salvar vidas** mediante detección temprana de shock hemorrágico evitable

---

## 📊 RESUMEN DE DISTRIBUCIÓN

| Momento | Diapositivas | Tiempo | Persona | Contenido |
|---------|-------------|--------|--------|----------|
| **EXORDIO** | 1-2 | ~3 min | Persona 1 | Portada, Gancho, Problema, Importancia, Tesis |
| **NARRATIO** | 3-5 | ~3.5 min | Persona 2 | Qué propone, Cómo se abordó, Tecnología y arquitectura |
| **DEMOSTRATIO** | 6 | ~2 min | Persona 3 | Avances logrados, estado actual |
| **EPÍLOGO** | 7-8 | ~1.5 min | Persona 3 | Conclusiones, limitaciones, futuro, impacto |
| **TOTAL** | **8 diapositivas** | **~10 min** | 3 personas | Presentación comprimida según formato Icesi |

---

## ✅ VERIFICACIÓN VS. FORMATO ICESI

- ✅ **EXORDIO:** Gancho (mortalidad prevenible) + Tesis (IA para detección temprana)  
- ✅ **NARRATIO:** Qué (modelo ML) + Cómo (CRISP-DM + 4 fases) + Tecnología (7 algoritmos)  
- ✅ **DEMOSTRATIO:** Estado actual (AUC 0.639) + Hitos (mejora vs baseline, Recall 86.5%)  
- ✅ **EPÍLOGO:** Síntesis (arquitectura robusta, no sistema operacional aún) + Proyección (datos temporales = éxito futuro)  
- ✅ No ideas nuevas en cierre  
- ✅ Cada persona ~3-3.5 minutos  
- ✅ 8 diapositivas (dentro de 6-9 recomendadas)

---

## 🎯 ESTRATEGIA POR PERSONA

**Persona 1 (EXORDIO - 3 min):**  
Gancho emocional (mortalidad evitable) → Problema clínico → Importancia → Tesis clara

**Persona 2 (NARRATIO - 3.5 min):**  
Explicar qué se construyó (objetivos) → Metodología rigurosa (CRISP-DM + TRIPOD) → Tecnología (arquitectura escalable)

**Persona 3 (DEMOSTRATIO + EPÍLOGO - 3.5 min):**  
Resultados concretos (tablas, mejoras) → Limitaciones honestas → Valor real (infraestructura) → Impacto futuro

---

## 📝 NOTAS FINALES

- **No se inventó nada:** Todos los datos vienen del HTML existente
- **Se eliminó:** 17 diapositivas de detalle técnico (cada experimento individual, gráficos comparativos extensos, tablas redundantes)
- **Se consolidó:** Información crítica en 8 slides seguibles en 10 minutos
- **Énfasis:** Honestidad sobre limitaciones + valor real de la arquitectura = mejor ciencia que pretender éxito prematuro
