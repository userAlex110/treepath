import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import StepGuide from "./components/StepGuide";
import JDAnalyzer from "./components/JDAnalyzer";
import AbilityForm from "./components/AbilityForm";
import AbilityResult from "./components/AbilityResult";
import ActionPlan from "./components/ActionPlan";
import ProjectSuggestion from "./components/ProjectSuggestion";
import ReportPreview from "./components/ReportPreview";
import Footer from "./components/Footer";
import { analyzeJD } from "./utils/analyzeJD";
import { diagnoseAbility } from "./utils/diagnoseAbility";
import { generatePlan } from "./utils/generatePlan";
import { recommendProject } from "./utils/recommendProject";
import { generateMarkdown } from "./utils/generateMarkdown";
import { loadTreePathState, saveTreePathState } from "./utils/storage";
import { defaultAbilityInput } from "./data/defaultAbilityInput";
import { analyzeTreePathWithAI } from "./services/treepathAiClient";

export default function App() {
  const restored = useMemo(() => loadTreePathState(), []);
  const [jdText, setJdText] = useState(restored.jdText || "");
  const [jdAnalysis, setJdAnalysis] = useState(restored.jdAnalysis || null);
  const [abilityInput, setAbilityInput] = useState(restored.abilityInput || defaultAbilityInput);
  const [abilityResult, setAbilityResult] = useState(restored.abilityResult || null);
  const [actionPlan, setActionPlan] = useState(restored.actionPlan || []);
  const [projectSuggestion, setProjectSuggestion] = useState(restored.projectSuggestion || null);
  const [analysisMode, setAnalysisMode] = useState(restored.analysisMode || "local");
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState("");

  const markdownReport = useMemo(
    () =>
      generateMarkdown({
        jdText,
        jdAnalysis,
        abilityInput,
        abilityResult,
        actionPlan,
        projectSuggestion,
      }),
    [jdText, jdAnalysis, abilityInput, abilityResult, actionPlan, projectSuggestion],
  );

  useEffect(() => {
    saveTreePathState({
      jdText,
      jdAnalysis,
      abilityInput,
      abilityResult,
      actionPlan,
      projectSuggestion,
      analysisMode,
    });
  }, [jdText, jdAnalysis, abilityInput, abilityResult, actionPlan, projectSuggestion, analysisMode]);

  async function handleAnalyzeJD(text = jdText) {
    if (analysisMode === "ai") {
      await handleGenerateRoute(abilityInput, text);
      return;
    }
    const result = analyzeJD(text);
    setJdAnalysis(result);
    const nextInput = { ...abilityInput, target: result.roleId };
    setAbilityInput(nextInput);
    if (abilityResult) {
      const nextAbility = diagnoseAbility(nextInput);
      setAbilityResult(nextAbility);
      setActionPlan(generatePlan(result, nextAbility, nextInput));
      setProjectSuggestion(recommendProject(nextInput.target, nextAbility));
    }
  }

  async function handleGenerateRoute(nextInput = abilityInput, nextJdText = jdText) {
    setAiError("");
    if (analysisMode === "ai") {
      setIsGenerating(true);
      try {
        const aiResult = await analyzeTreePathWithAI({
          jdText: nextJdText,
          abilityInput: nextInput,
        });
        setJdAnalysis(aiResult.jdAnalysis);
        setAbilityResult(aiResult.abilityResult);
        setActionPlan(aiResult.actionPlan);
        setProjectSuggestion(aiResult.projectSuggestion);
        return;
      } catch (error) {
        setAiError(`${error.message} 已回退到本地规则库。`);
      } finally {
        setIsGenerating(false);
      }
    }

    const analysis = analyzeJD(nextJdText);
    const diagnosis = diagnoseAbility(nextInput);
    const plan = generatePlan(analysis, diagnosis, nextInput);
    const project = recommendProject(nextInput.target, diagnosis);

    setJdAnalysis(analysis);
    setAbilityResult(diagnosis);
    setActionPlan(plan);
    setProjectSuggestion(project);
  }

  return (
    <div className="min-h-screen bg-[#f6f8f5] text-slate-950">
      <Header />
      <main>
        <HeroSection onStart={() => document.getElementById("jd")?.scrollIntoView({ behavior: "smooth" })} />
        <StepGuide />
        <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 pb-20 sm:px-6 lg:px-8">
          <JDAnalyzer
            jdText={jdText}
            setJdText={setJdText}
            jdAnalysis={jdAnalysis}
            onAnalyze={handleAnalyzeJD}
            analysisMode={analysisMode}
            setAnalysisMode={setAnalysisMode}
            isGenerating={isGenerating}
            aiError={aiError}
          />
          <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
            <AbilityForm
              abilityInput={abilityInput}
              setAbilityInput={setAbilityInput}
              onGenerate={handleGenerateRoute}
              isGenerating={isGenerating}
            />
            <AbilityResult result={abilityResult} abilityInput={abilityInput} />
          </div>
          <ActionPlan actionPlan={actionPlan} />
          <ProjectSuggestion project={projectSuggestion} />
          <ReportPreview markdown={markdownReport} canExport={Boolean(jdAnalysis && abilityResult)} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
