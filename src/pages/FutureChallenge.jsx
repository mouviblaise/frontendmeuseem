import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Sparkles } from '@react-three/drei';
import '../styles/future-challenge.css';
import '../styles/future-challenge-3d.css';

const questions = [
  {
    era: 'HISTOIRE',
    year: '2007',
    shape: 'phone',
    question: 'Quelle entreprise a lancé le premier iPhone en 2007 ?',
    answers: ['Samsung', 'Apple', 'Microsoft', 'Nokia'],
    correct: 1,
    explanation:
      "Apple a présenté le premier iPhone en janvier 2007. Il a profondément transformé notre rapport aux téléphones mobiles."
  },
  {
    era: 'HISTOIRE',
    year: '2012',
    shape: 'dna',
    question: 'Quelle technologie révolutionnaire permet de modifier l’ADN avec précision ?',
    answers: ['Bluetooth', 'CRISPR-Cas9', 'Wi-Fi 6', 'GPS'],
    correct: 1,
    explanation:
      "CRISPR-Cas9 est une technologie d'édition génétique qui a ouvert de nouvelles perspectives pour la recherche biologique et médicale."
  },
  {
    era: 'HISTOIRE',
    year: '2016',
    shape: 'waves',
    question: 'Quelle découverte majeure a été annoncée par la collaboration LIGO en 2016 ?',
    answers: [
      'Une nouvelle planète',
      'Les ondes gravitationnelles',
      'Une nouvelle galaxie',
      'Une forme de vie extraterrestre'
    ],
    correct: 1,
    explanation:
      "LIGO a annoncé en février 2016 la première détection directe des ondes gravitationnelles, initialement observées en septembre 2015."
  },
  {
    era: 'HISTOIRE',
    year: '2022',
    shape: 'telescope',
    question: 'Quel télescope spatial a livré ses premières images scientifiques en 2022 ?',
    answers: [
      'Hubble',
      'Kepler',
      'James Webb',
      'Spitzer'
    ],
    correct: 2,
    explanation:
      "Le télescope spatial James Webb a dévoilé ses premières images scientifiques en juillet 2022, ouvrant une nouvelle fenêtre sur l'Univers."
  },
  {
    era: 'FUTUR IMAGINÉ',
    year: '2035',
    shape: 'city',
    question: 'Dans notre scénario fictif de 2035, quelle technologie pourrait aider les villes à réduire leur consommation énergétique ?',
    answers: [
      'Des bâtiments intelligents autonomes',
      'Des machines à vapeur',
      'Des téléphones à cadran',
      'Des lampes à pétrole'
    ],
    correct: 0,
    explanation:
      "Dans notre vision prospective, des bâtiments connectés pourraient ajuster automatiquement leur consommation selon les besoins et les ressources disponibles. Il s'agit d'un scénario imaginé."
  },
  {
    era: 'FUTUR IMAGINÉ',
    year: '2046',
    shape: 'earth',
    question: 'Dans le futur imaginé par MUSEUM 2046, quel défi pourrait devenir central pour l’humanité ?',
    answers: [
      'Supprimer toute technologie',
      'Vivre sans énergie',
      'Concilier progrès technologique et préservation de la planète',
      'Abandonner toute recherche scientifique'
    ],
    correct: 2,
    explanation:
      "Notre scénario de 2046 imagine une humanité qui cherche à concilier innovation, responsabilité environnementale et progrès collectif. C'est une projection, pas une prédiction."
  }
];

/* ---------- OBJETS 3D ---------- */

function Shape({ type, color = '#2563eb' }) {
  const mat = { color, roughness: 0.3, metalness: 0.25 };

  switch (type) {
    case 'phone':
      return (
        <group rotation={[0, 0.4, 0]}>
          <RoundedBox args={[1.0, 2.0, 0.12]} radius={0.12} smoothness={4}>
            <meshStandardMaterial color="#1e293b" roughness={0.2} metalness={0.6} />
          </RoundedBox>
          <mesh position={[0, 0, 0.07]}>
            <planeGeometry args={[0.86, 1.82]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
          </mesh>
        </group>
      );

    case 'dna':
      return (
        <mesh>
          <torusKnotGeometry args={[0.7, 0.2, 160, 24, 2, 5]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      );

    case 'waves':
      return (
        <group rotation={[Math.PI / 2.5, 0, 0]}>
          {[0.4, 0.8, 1.2, 1.6].map((r) => (
            <mesh key={r}>
              <torusGeometry args={[r, 0.04, 16, 80]} />
              <meshStandardMaterial {...mat} />
            </mesh>
          ))}
          <mesh>
            <sphereGeometry args={[0.18, 24, 24]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
        </group>
      );

    case 'telescope': {
      const hexes = [[0, 0]];
      for (let i = 0; i < 6; i += 1) {
        const a = (i * Math.PI) / 3;
        hexes.push([Math.cos(a) * 0.55, Math.sin(a) * 0.55]);
      }
      return (
        <group rotation={[-0.3, 0.4, 0]}>
          {hexes.map(([x, y], i) => (
            <mesh key={i} position={[x, y + 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.31, 0.31, 0.06, 6]} />
              <meshStandardMaterial color="#f5c542" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
          <mesh position={[0, -0.9, -0.2]} rotation={[0.2, 0, 0]}>
            <boxGeometry args={[2.2, 0.03, 1.4]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.5} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.3, -0.1]}>
            <cylinderGeometry args={[0.05, 0.05, 1, 12]} />
            <meshStandardMaterial color="#64748b" />
          </mesh>
        </group>
      );
    }

    case 'city':
      return (
        <group position={[0, -0.6, 0]}>
          {[
            [-0.9, 0.7, 0, 0.6, 1.4],
            [-0.2, 1.1, 0.2, 0.7, 2.2],
            [0.6, 0.9, -0.1, 0.6, 1.8],
            [1.2, 0.5, 0.2, 0.5, 1.0],
            [0.2, 0.4, -0.7, 0.8, 0.8],
          ].map(([x, y, z, w, h], i) => (
            <mesh key={i} position={[x, y, z]}>
              <boxGeometry args={[w, h, w]} />
              <meshStandardMaterial {...mat} />
            </mesh>
          ))}
        </group>
      );

    case 'earth':
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.95, 48, 48]} />
            <meshStandardMaterial color="#22c55e" roughness={0.6} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.98, 24, 24]} />
            <meshStandardMaterial color="#ffffff" wireframe transparent opacity={0.5} />
          </mesh>
          <mesh rotation={[Math.PI / 2.4, 0, 0]}>
            <torusGeometry args={[1.5, 0.03, 16, 100]} />
            <meshStandardMaterial color="#2563eb" emissive="#2563eb" emissiveIntensity={0.5} />
          </mesh>
        </group>
      );

    case 'trophy':
      return (
        <group position={[0, -0.9, 0]}>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.55, 0.6, 0.16, 32]} />
            <meshStandardMaterial {...mat} metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.1, 0.14, 0.7, 20]} />
            <meshStandardMaterial {...mat} metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 1.3, 0]}>
            <cylinderGeometry args={[0.75, 0.3, 1.0, 32, 1, true]} />
            <meshStandardMaterial {...mat} metalness={0.8} roughness={0.25} side={2} />
          </mesh>
          <mesh position={[0, 0.85, 0]}>
            <sphereGeometry args={[0.3, 24, 24]} />
            <meshStandardMaterial {...mat} metalness={0.8} roughness={0.25} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.85, 1.35, 0]} rotation={[0, 0, 0]}>
              <torusGeometry args={[0.28, 0.05, 12, 32]} />
              <meshStandardMaterial {...mat} metalness={0.8} roughness={0.25} />
            </mesh>
          ))}
        </group>
      );

    default:
      return null;
  }
}

/* ---------- OBJET DE QUESTION (réagit à la réponse) ---------- */

const FEEDBACK_COLORS = { correct: '#16a34a', incorrect: '#dc2626', none: '#2563eb' };

function QuestionObject({ shape, feedback }) {
  const group = useRef();
  const base = useRef();
  const feedbackKey = feedback || 'none';

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;

    if (feedback === 'correct') {
      group.current.rotation.y += delta * 3;
      const s = 1.1 + Math.sin(t * 8) * 0.06;
      group.current.scale.set(s, s, s);
      group.current.position.x *= 0.9;
    } else if (feedback === 'incorrect') {
      group.current.rotation.y += delta * 0.3;
      group.current.position.x = Math.sin(t * 38) * 0.12;
      group.current.scale.set(0.92, 0.92, 0.92);
    } else {
      group.current.rotation.y += delta * 0.7;
      group.current.scale.lerp({ x: 1, y: 1, z: 1 }, 0.1);
      group.current.position.x *= 0.9;
    }

    if (base.current) {
      base.current.material.emissiveIntensity =
        feedback ? 0.7 + Math.sin(t * 6) * 0.2 : 0.25;
    }
  });

  return (
    <>
      <mesh position={[0, -1.35, 0]}>
        <cylinderGeometry args={[1.6, 1.8, 0.2, 48]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
      </mesh>
      <mesh ref={base} position={[0, -1.23, 0]}>
        <cylinderGeometry args={[1.6, 1.6, 0.03, 48]} />
        <meshStandardMaterial
          color={FEEDBACK_COLORS[feedbackKey]}
          emissive={FEEDBACK_COLORS[feedbackKey]}
          emissiveIntensity={0.25}
        />
      </mesh>

      <Float speed={2} floatIntensity={0.4} rotationIntensity={0}>
        <group ref={group}>
          <Shape type={shape} color={FEEDBACK_COLORS.none} />
        </group>
      </Float>

      {feedback === 'correct' && (
        <Sparkles count={50} scale={[4, 3, 3]} size={6} speed={1.2} color="#16a34a" />
      )}
    </>
  );
}

function QuestionStage({ shape, feedback }) {
  return (
    <div className="challenge-stage">
      <Canvas camera={{ position: [0, 0.6, 6], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 6, 5]} intensity={1.5} />
        <pointLight position={[-3, 1, 3]} intensity={10} color={FEEDBACK_COLORS[feedback || 'none']} />
        <QuestionObject key={shape} shape={shape} feedback={feedback} />
      </Canvas>
    </div>
  );
}

/* ---------- TROPHÉE (RÉSULTAT) ---------- */

function TrophyScene({ color }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.8;
  });

  return (
    <>
      <Float speed={2} floatIntensity={0.4} rotationIntensity={0}>
        <group ref={ref}>
          <Shape type="trophy" color={color} />
        </group>
      </Float>
      <Sparkles count={70} scale={[5, 4, 4]} size={5} speed={0.6} color={color} />
    </>
  );
}

function TrophyStage({ score }) {
  const color = score >= 4 ? '#f5b301' : score >= 2 ? '#94a3b8' : '#b87333';

  return (
    <div className="challenge-stage result">
      <Canvas camera={{ position: [0, 0.6, 6], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 6, 5]} intensity={1.6} />
        <pointLight position={[-3, 2, 3]} intensity={10} color={color} />
        <TrophyScene color={color} />
      </Canvas>
    </div>
  );
}

/* ---------- PAGE ---------- */

function FutureChallenge() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[currentQuestion];

  const feedback =
    selectedAnswer === null
      ? null
      : selectedAnswer === question.correct
      ? 'correct'
      : 'incorrect';

  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(index);

    if (index === question.correct) {
      setScore((previousScore) => previousScore + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer(null);
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setFinished(false);
  };

  const progress = finished
    ? 100
    : ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="challenge-page">

      <section className="challenge-hero">
        <span className="challenge-badge">
          MUSEUM 2046 · EXPÉRIENCE INTERACTIVE
        </span>

        <h1>
          Le <span>Défi du futur</span>
        </h1>

        <p>
          Six questions pour explorer les grandes innovations
          de notre histoire et imaginer les possibilités de demain.
        </p>

        <div className="challenge-info">
          <span>6 QUESTIONS</span>
          <span>2006 — 2046</span>
          <span>TESTEZ VOS CONNAISSANCES</span>
        </div>
      </section>

      <section className="challenge-container">

        <div className="challenge-progress-header">
          <span>
            {finished
              ? 'EXPÉRIENCE TERMINÉE'
              : `QUESTION ${currentQuestion + 1} / ${questions.length}`}
          </span>

          <span>{Math.round(progress)} %</span>
        </div>

        <div className="challenge-progress">
          <div
            className="challenge-progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {!finished ? (
          <div className="challenge-card">

            {/* SCÈNE 3D DE LA QUESTION */}
            <QuestionStage shape={question.shape} feedback={feedback} />

            <div className="challenge-question-meta">
              <span>{question.era}</span>
              <span>{question.year}</span>
            </div>

            <h2>{question.question}</h2>

            <div className="challenge-answers">
              {question.answers.map((answer, index) => {
                let answerClass = '';

                if (selectedAnswer !== null) {
                  if (index === question.correct) {
                    answerClass = 'correct';
                  } else if (index === selectedAnswer) {
                    answerClass = 'incorrect';
                  }
                }

                return (
                  <button
                    key={index}
                    className={`challenge-answer ${answerClass}`}
                    onClick={() => handleAnswer(index)}
                    disabled={selectedAnswer !== null}
                  >
                    <span className="answer-letter">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span>{answer}</span>

                    {selectedAnswer !== null &&
                      index === question.correct && (
                        <i className="bi bi-check-circle-fill"></i>
                      )}

                    {selectedAnswer === index &&
                      index !== question.correct && (
                        <i className="bi bi-x-circle-fill"></i>
                      )}
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <div className="challenge-explanation">
                <strong>
                  {selectedAnswer === question.correct
                    ? 'EXCELLENTE RÉPONSE !'
                    : 'PAS TOUT À FAIT !'}
                </strong>

                <p>{question.explanation}</p>

                <button
                  className="challenge-next-btn"
                  onClick={nextQuestion}
                >
                  {currentQuestion === questions.length - 1
                    ? 'Voir mon résultat'
                    : 'Question suivante'}
                  <i className="bi bi-arrow-right"></i>
                </button>
              </div>
            )}

          </div>
        ) : (
          <div className="challenge-result">

            {/* TROPHÉE 3D */}
            <TrophyStage score={score} />

            <span className="result-label">
              VOTRE EXPLORATION EST TERMINÉE
            </span>

            <h2>
              {score === questions.length
                ? 'Explorateur exceptionnel !'
                : score >= 4
                ? 'Excellent explorateur !'
                : score >= 2
                ? 'Belle découverte !'
                : 'Le voyage ne fait que commencer !'}
            </h2>

            <div className="result-score">
              {score}
              <span> / {questions.length}</span>
            </div>

            <p>
              Vous avez obtenu {score} bonne(s) réponse(s) sur{' '}
              {questions.length}.
              Continuez à explorer les inventions qui ont marqué
              notre histoire et celles qui pourraient transformer
              notre avenir.
            </p>

            <div className="result-actions">
              <button onClick={restartQuiz}>
                <i className="bi bi-arrow-repeat"></i>
                Recommencer
              </button>

              <Link to="/collections">
                Explorer les collections
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>

          </div>
        )}

      </section>

    </div>
  );
}

export default FutureChallenge;