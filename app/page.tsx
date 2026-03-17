"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Bookmark,
  BookOpen,
  PlayCircle,
  Layers,
  Link2,
  ClipboardCheck,
  ShieldCheck,
  ChevronRight,
  RefreshCcw,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

type Competency = {
  id: number;
  title: string;
  active: boolean;
};

type TheoryBlock = {
  id: string;
  title: string;
  text: string;
  takeaway: string[];
  quickCheck: string;
};

type VideoItem = {
  id: string;
  title: string;
  description: string;
  why: string;
};

type MatchingPair = {
  left: string;
  right: string;
  explain: string;
};

type QuizQuestion = {
  id: number;
  type: "mcq" | "tf";
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

type StudentRecord = {
  id: number;
  name: string;
  email: string;
  group: string;
  status: "active" | "inactive";
  progress: number;
  quizAvg: number;
  matchingAvg: number;
  lastAction?: string;
};

const competencyCatalog: Competency[] = [
  { id: 1, title: "The Trade and the Training Process", active: true },
  { id: 2, title: "Health, Safety and Environmental Protection", active: false },
  { id: 3, title: "Retrieval of Technical Information", active: false },
  { id: 4, title: "Shop Work", active: false },
  { id: 5, title: "Heating, Welding and Cutting Tasks", active: false },
  { id: 6, title: "Interpersonal Relationships at Work", active: false },
  { id: 7, title: "Repair and Replace Wheels and Their Components", active: false },
  { id: 8, title: "Inspect Hydraulic and Pneumatic Systems", active: false },
  { id: 9, title: "Maintain and Repair Suspensions, Chassis Frames and Fifth Wheels", active: false },
  { id: 10, title: "Inspect Electrical and Electronic Systems", active: false },
  { id: 11, title: "Maintain and Repair Hydraulic Power Steering Systems", active: false },
  { id: 12, title: "Maintain and Repair Hydraulic and Pneumatic Braking Systems", active: false },
  { id: 13, title: "Repair Transmission Systems", active: false },
  { id: 14, title: "Repair Differential Systems", active: false },
  { id: 15, title: "Maintain and Replace Automatic Transmissions", active: false },
  { id: 16, title: "Maintain and Repair Charging and Starting Systems", active: false },
  { id: 17, title: "Repair Hydraulic Equipment on a Heavy Vehicle", active: false },
  { id: 18, title: "Repair Cab Elements, Accessories and Circuits", active: false },
  { id: 19, title: "Perform General Maintenance Tasks on Diesel Injection Systems and Engine Brakes", active: false },
  { id: 20, title: "Tune Diesel Engines", active: false },
  { id: 21, title: "Inspect and Replace Diesel Engines", active: false },
  { id: 22, title: "Repair Diesel Engines", active: false },
  { id: 23, title: "Perform Periodic Maintenance on a Heavy Vehicle", active: false },
  { id: 24, title: "Enter the Workforce", active: false },
];

const theoryBlocks: TheoryBlock[] = [
  {
    id: "trade-nature",
    title: "Nature of the Trade",
    text: "Heavy vehicle mechanics inspect, maintain, diagnose, adjust, repair, and replace systems that affect vehicle safety, reliability, and service life. The trade includes routine service work, troubleshooting, and professional responsibility in a real shop environment.",
    takeaway: [
      "The trade is more than repair work.",
      "Preventive maintenance and diagnosis are core duties.",
      "Vehicle safety and uptime depend on correct work.",
    ],
    quickCheck: "What are two main types of work a heavy vehicle mechanic performs?",
  },
  {
    id: "job-market",
    title: "Job Market and Career Opportunities",
    text: "Students need a realistic view of where heavy vehicle mechanics work, what employers expect, and how career paths can grow over time. This includes company types, hiring criteria, mobility, promotion, and long-term development.",
    takeaway: [
      "Employment settings vary across the trade.",
      "Hiring expectations matter before entering the field.",
      "Career growth can continue after graduation.",
    ],
    quickCheck: "Name two things a student should research about the heavy vehicle mechanic job market.",
  },
  {
    id: "ethics-responsibilities",
    title: "Working Conditions, Ethics, and Responsibilities",
    text: "This competency introduces real shop expectations: work habits, responsibility, reliability, professional ethics, and respect for others. Students must understand the trade honestly, not as an idealized version.",
    takeaway: [
      "Professional conduct is part of the job.",
      "Ethics affect safety, quality, and trust.",
      "Heavy vehicle work demands maturity and discipline.",
    ],
    quickCheck: "Why is professional ethics important in heavy vehicle mechanics?",
  },
  {
    id: "tech-change",
    title: "Technological Changes in the Trade",
    text: "Heavy vehicle mechanics now work with more electronics, diagnostics, new materials, and regulatory requirements than before. A modern mechanic must keep learning and must use technical information correctly.",
    takeaway: [
      "Electronics and diagnostics are normal trade tools.",
      "Old habits alone are not enough in the modern shop.",
      "Ongoing learning is part of the job.",
    ],
    quickCheck: "Give one example of a technological change that affects heavy vehicle mechanics today.",
  },
  {
    id: "training-program",
    title: "Understanding the Training Program",
    text: "The Heavy Vehicle Mechanics program is competency-based. Students need to understand how Competency 1 fits into the full training sequence, how competencies connect, and how evaluation links to actual trade readiness.",
    takeaway: [
      "The program follows competency order.",
      "Learning is tied to real work expectations.",
      "Evaluation is linked to competency development.",
    ],
    quickCheck: "What does competency-based training mean in this program?",
  },
  {
    id: "related-trades",
    title: "Related Trades and Ongoing Training",
    text: "Heavy vehicle training can connect to related fields such as agricultural mechanics, diesel and electronic control work, parts support, and other technical roles. Students also need to understand that ongoing training continues after school.",
    takeaway: [
      "The trade can lead to several related pathways.",
      "Manufacturer and industry training continue after school.",
      "Career development is ongoing, not one-time.",
    ],
    quickCheck: "Why is ongoing training important after graduation?",
  },
  {
    id: "self-assessment",
    title: "Self-Assessment and Career Choice",
    text: "This competency ends with honest reflection. Students compare trade requirements with their personal aptitudes, preferences, interests, and long-term goals to decide whether the trade fits them.",
    takeaway: [
      "Self-assessment is required, not optional.",
      "Career choice should be based on real trade expectations.",
      "Reflection supports better long-term decisions.",
    ],
    quickCheck: "What is one personal strength that could help a student succeed in this trade?",
  },
];

const videos: VideoItem[] = [
  {
    id: "v1",
    title: "Orientation for Heavy Equipment Students",
    description: "Introductory orientation-style video for new trade students.",
    why: "Helps students understand shop culture, expectations, and learning mindset.",
  },
  {
    id: "v2",
    title: "Job Talks – Truck and Coach Technician – Jake Explains What You Need to Be Successful",
    description: "Career-focused trade video.",
    why: "Supports job awareness, work expectations, and career fit reflection.",
  },
  {
    id: "v3",
    title: "How a Diesel Engine Works",
    description: "Basic system overview for beginners.",
    why: "Gives early technical context for later HVM competencies.",
  },
  {
    id: "v4",
    title: "Truck 101: How a Semi-Truck Works – Engine, Transmission …",
    description: "General heavy truck system overview.",
    why: "Helps students connect the trade to the complete vehicle.",
  },
];

const flashcardsSeed: Array<[string, string]> = [
  ["Heavy vehicle mechanic", "A technician who inspects, maintains, diagnoses, and repairs heavy vehicle systems."],
  ["Competency-based training", "Training organized around specific trade competencies that build in sequence."],
  ["Professional ethics", "Standards of responsible behaviour and decision-making in the trade."],
  ["Job market", "Employment opportunities, hiring conditions, and workplace realities in the trade."],
  ["Labour mobility", "Ability to work across provinces or regions under relevant rules and requirements."],
  ["Technology watch", "Keeping up with new tools, systems, regulations, and training."],
  ["Related trades", "Connected career paths that use overlapping technical skills."],
  ["Ongoing training", "Continued learning after initial school training."],
  ["Aptitude", "A natural or developed ability that supports success in a task or trade."],
  ["Career aspiration", "A long-term work goal or direction."],
  ["Training process", "The structure of learning, evaluation, and competency development in the program."],
  ["Certification", "Formal recognition that training or qualification requirements have been met."],
];

const matchingSeed: MatchingPair[] = [
  {
    left: "Professional ethics",
    right: "Standards for responsible professional behaviour",
    explain: "Ethics guide decisions, conduct, and trust in real shop work.",
  },
  {
    left: "Competency-based approach",
    right: "Training based on required competencies",
    explain: "Students progress through defined competencies linked to the trade.",
  },
  {
    left: "Labour mobility",
    right: "Ability to work across provinces or regions",
    explain: "Mobility matters for long-term job opportunities.",
  },
  {
    left: "Ongoing training",
    right: "Continued learning after initial schooling",
    explain: "Modern heavy vehicle work keeps changing, so training continues.",
  },
  {
    left: "Job market",
    right: "Employment opportunities and hiring conditions",
    explain: "Students need a realistic view of available work and employer expectations.",
  },
  {
    left: "Technology watch",
    right: "Staying current with tools, systems, and regulations",
    explain: "Technology changes affect diagnosis, procedures, and career growth.",
  },
];

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    type: "mcq",
    question: "Competency 1 mainly helps the student:",
    options: [
      "Rebuild an engine",
      "Determine suitability for the trade and training process",
      "Diagnose brake faults",
      "Replace steering components",
    ],
    answer: 1,
    explanation: "Competency 1 is focused on trade awareness, training process understanding, and career fit.",
  },
  {
    id: 2,
    type: "tf",
    question: "Competency 1 is a behavioural competency.",
    options: ["True", "False"],
    answer: 1,
    explanation: "Competency 1 is situational, not behavioural.",
  },
  {
    id: 3,
    type: "mcq",
    question: "Which statement best describes the heavy vehicle mechanic trade?",
    options: [
      "Only replacing broken parts",
      "Maintaining, diagnosing, repairing, and keeping vehicles safe and reliable",
      "Only engine work",
      "Only scan tool work",
    ],
    answer: 1,
    explanation: "The trade includes maintenance, diagnosis, adjustment, repair, and replacement across major systems.",
  },
  {
    id: 4,
    type: "mcq",
    question: "Which is part of technology change in the trade?",
    options: ["Fewer systems to understand", "Less need for technical information", "More electronics and diagnostics", "No need for ongoing training"],
    answer: 2,
    explanation: "Modern heavy vehicle work increasingly depends on electronics, diagnostics, and correct technical information.",
  },
  {
    id: 5,
    type: "tf",
    question: "Ongoing training matters even after graduation.",
    options: ["True", "False"],
    answer: 0,
    explanation: "The trade keeps changing, so continued learning remains necessary.",
  },
  {
    id: 6,
    type: "mcq",
    question: "What does competency-based training emphasize?",
    options: ["Random topic order", "Only written exams", "Skill development through defined competencies", "No link to real work"],
    answer: 2,
    explanation: "Competency-based training organizes learning around required competencies tied to the trade.",
  },
  {
    id: 7,
    type: "mcq",
    question: "Which topic belongs in Competency 1?",
    options: ["Automatic transmission overhaul", "Career fit and training process", "Fuel injector timing", "ABS wheel speed testing"],
    answer: 1,
    explanation: "Competency 1 focuses on understanding the trade, training process, and career choice.",
  },
  {
    id: 8,
    type: "tf",
    question: "Professional ethics are part of trade readiness.",
    options: ["True", "False"],
    answer: 0,
    explanation: "Professional ethics affect safety, quality, responsibility, and workplace trust.",
  },
  {
    id: 9,
    type: "mcq",
    question: "Which section requirement is needed to complete the matching activity?",
    options: ["Any score counts", "Only open the activity", "Submit and reach at least 80%", "Finish in one attempt"],
    answer: 2,
    explanation: "The matching section is complete only when submitted at 80% or higher.",
  },
  {
    id: 10,
    type: "mcq",
    question: "What should a student compare during the final reflection?",
    options: ["Tool prices and tire sizes", "Trade requirements with aptitudes, interests, and goals", "Only class marks", "Only the teacher's opinion"],
    answer: 1,
    explanation: "The competency ends with honest self-assessment against real trade expectations.",
  },
];

const initialStudents: StudentRecord[] = [
  { id: 1, name: "Alex Martin", email: "alex@student.local", group: "HVM-AM", status: "active", progress: 72, quizAvg: 84, matchingAvg: 83 },
  { id: 2, name: "Jamie Chen", email: "jamie@student.local", group: "HVM-AM", status: "active", progress: 58, quizAvg: 76, matchingAvg: 81 },
  { id: 3, name: "Noah Singh", email: "noah@student.local", group: "HVM-PM", status: "inactive", progress: 24, quizAvg: 68, matchingAvg: 70 },
];

const initialRecentEdits = [
  "Updated C1 theory topic blocks",
  "Published C1 quiz bank",
  "Reordered homepage dashboard cards",
  "Adjusted matching pass threshold to 80%",
];

function getStatus(progress: number): "Not Started" | "In Progress" | "Completed" {
  if (progress === 0) return "Not Started";
  if (progress >= 100) return "Completed";
  return "In Progress";
}

function SectionCard({
  icon: Icon,
  title,
  children,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <Card className="border-slate-700 bg-slate-900/80 shadow-2xl shadow-black/20">
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2 text-slate-100">
            <Icon className="h-5 w-5 text-cyan-400" />
            {title}
          </CardTitle>
        </div>
        {action}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export default function Page() {
  const [role, setRole] = useState<"student" | "admin">("student");
  const [search, setSearch] = useState("");
  const [selectedCompetency, setSelectedCompetency] = useState(1);

  const [bookmarks, setBookmarks] = useState<string[]>([
    "Competency 1 Overview",
    "Video: How a Diesel Engine Works",
  ]);

  const [lastActivity, setLastActivity] = useState({
    competency: "Competency 1 — The Trade and the Training Process",
    quiz: "C1 Quiz A — Trade Awareness",
    matching: "C1 Matching Set A",
    bookmark: "Video: How a Diesel Engine Works",
  });

  const [completedTheory, setCompletedTheory] = useState<Record<string, boolean>>({});
  const [openedVideos, setOpenedVideos] = useState<Record<string, boolean>>({});
  const [reviewedCards, setReviewedCards] = useState<Record<string, boolean>>({});
  const [matchingSelections, setMatchingSelections] = useState<Record<string, string>>({});
  const [matchingSubmitted, setMatchingSubmitted] = useState(false);

  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizFeedback, setQuizFeedback] = useState<null | {
    correct: boolean;
    correctAnswer: string;
    explanation: string;
  }>(null);
  const [bestQuizScore, setBestQuizScore] = useState(80);

  const [students, setStudents] = useState<StudentRecord[]>(initialStudents);
  const [classFilter, setClassFilter] = useState("All");

  const [sectionVisibility, setSectionVisibility] = useState<Record<string, boolean>>({
    overview: true,
    theory: true,
    videos: true,
    flashcards: true,
    matching: true,
    quizzes: true,
  });

  const [published, setPublished] = useState<Record<string, boolean>>({
    overview: true,
    theory: true,
    videos: true,
    flashcards: true,
    matching: true,
    quizzes: true,
  });

  const [overviewIntro, setOverviewIntro] = useState(
    "This competency helps students understand what the heavy vehicle mechanic trade really involves, how the HVM program is organized, and whether this trade is a good fit for them."
  );

  const filteredCompetencies = useMemo(() => {
    const q = search.trim().toLowerCase();
    return competencyCatalog.filter((c) => `${c.id} ${c.title}`.toLowerCase().includes(q));
  }, [search]);

  const theoryComplete = theoryBlocks.length > 0 && theoryBlocks.every((b) => completedTheory[b.id]);
  const videoComplete = Object.keys(openedVideos).length > 0;
  const flashcardComplete = flashcardsSeed.every(([term]) => reviewedCards[term]);

  const matchingScore = useMemo(() => {
    const total = matchingSeed.length;
    const correct = matchingSeed.filter((pair) => matchingSelections[pair.left] === pair.right).length;
    return Math.round((correct / total) * 100);
  }, [matchingSelections]);

  const matchingComplete = matchingSubmitted && matchingScore >= 80;

  const quizCurrentScore = useMemo(() => {
    const answered = Object.keys(quizAnswers).length;
    if (answered === 0) return 0;
    const correct = quizQuestions.filter((q) => quizAnswers[q.id] === q.answer).length;
    return Math.round((correct / quizQuestions.length) * 100);
  }, [quizAnswers]);

  const quizComplete = bestQuizScore >= 80;

  const progressParts = [theoryComplete, videoComplete, flashcardComplete, matchingComplete, quizComplete];
  const studentProgress = Math.round((progressParts.filter(Boolean).length / progressParts.length) * 100);
  const competencyStatus = getStatus(studentProgress);

  const classStudents = classFilter === "All" ? students : students.filter((s) => s.group === classFilter);

  const classAverageCompletion = classStudents.length
    ? Math.round(classStudents.reduce((a, s) => a + s.progress, 0) / classStudents.length)
    : 0;

  const classAverageQuiz = classStudents.length
    ? Math.round(classStudents.reduce((a, s) => a + s.quizAvg, 0) / classStudents.length)
    : 0;

  const classAverageMatching = classStudents.length
    ? Math.round(classStudents.reduce((a, s) => a + s.matchingAvg, 0) / classStudents.length)
    : 0;

  const question = quizQuestions[quizIndex];
  const groupOptions = ["All", ...Array.from(new Set(students.map((s) => s.group)))];

  const onAnswerQuiz = (choiceIndex: number) => {
    const correct = choiceIndex === question.answer;
    const updated = { ...quizAnswers, [question.id]: choiceIndex };
    setQuizAnswers(updated);
    setQuizFeedback({
      correct,
      correctAnswer: question.options[question.answer],
      explanation: question.explanation,
    });

    const projected = Math.round(
      (quizQuestions.filter((q) => (q.id === question.id ? choiceIndex : updated[q.id]) === q.answer).length /
        quizQuestions.length) *
        100
    );

    if (quizIndex === quizQuestions.length - 1) {
      setBestQuizScore((prev) => Math.max(prev, projected));
      setLastActivity((a) => ({ ...a, quiz: "C1 Quiz A — Trade Awareness" }));
    }
  };

  const resetQuizAttempt = () => {
    setQuizIndex(0);
    setQuizAnswers({});
    setQuizFeedback(null);
  };

  const toggleBookmark = (label: string) => {
    setBookmarks((prev) => (prev.includes(label) ? prev.filter((b) => b !== label) : [...prev, label]));
    setLastActivity((a) => ({ ...a, bookmark: label }));
  };

  const openVideo = (title: string) => {
    setOpenedVideos((prev) => ({ ...prev, [title]: true }));
    setLastActivity((a) => ({ ...a, competency: "Competency 1 — The Trade and the Training Process" }));
  };

  const mockResendInvite = (studentId: number) => {
    setStudents((prev) => prev.map((s) => (s.id === studentId ? { ...s, lastAction: "Invite resent" } : s)));
  };

  const mockResetPassword = (studentId: number) => {
    setStudents((prev) => prev.map((s) => (s.id === studentId ? { ...s, lastAction: "Password reset" } : s)));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-5 shadow-2xl shadow-black/20 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-cyan-400">
              <ShieldCheck className="h-4 w-4" />
              HVM Student Study Platform Prototype
            </div>
            <h1 className="text-2xl font-semibold md:text-3xl">Private competency-first test build</h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-300">
              Dark-theme prototype for teacher/admin and invited students only. Competency 1 is live. All other
              competencies remain visible in official order as coming-soon placeholders.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-1">
              <Button
                variant={role === "student" ? "default" : "ghost"}
                className={role === "student" ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400" : "text-slate-200"}
                onClick={() => setRole("student")}
              >
                Student View
              </Button>
              <Button
                variant={role === "admin" ? "default" : "ghost"}
                className={role === "admin" ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400" : "text-slate-200"}
                onClick={() => setRole("admin")}
              >
                Admin View
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="space-y-6">
            <Card className="border-slate-700 bg-slate-900/80">
              <CardHeader>
                <CardTitle className="text-slate-100">Competency Search</CardTitle>
                <CardDescription className="text-slate-400">Search competencies only</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by number or title"
                    className="border-slate-700 bg-slate-950 pl-9 text-slate-100 placeholder:text-slate-500"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-700 bg-slate-900/80">
              <CardHeader>
                <CardTitle className="text-slate-100">Competencies</CardTitle>
                <CardDescription className="text-slate-400">All competencies visible at all times</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {filteredCompetencies.map((c) => {
                  const isSelected = selectedCompetency === c.id;
                  const active = c.id === 1;
                  const progress = c.id === 1 ? studentProgress : 0;

                  return (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCompetency(c.id)}
                      className={`w-full rounded-2xl border p-3 text-left transition ${
                        isSelected
                          ? "border-cyan-500 bg-cyan-500/10"
                          : "border-slate-800 bg-slate-950/60 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs text-cyan-400">Competency {c.id}</div>
                          <div className="mt-1 text-sm font-medium text-slate-100">{c.title}</div>
                        </div>
                        <Badge className={active ? "bg-cyan-500/20 text-cyan-300" : "bg-slate-800 text-slate-400"}>
                          {active ? getStatus(progress) : "Not Started"}
                        </Badge>
                      </div>
                      <div className="mt-3">
                        <Progress value={active ? progress : 0} className="h-2 bg-slate-800" />
                      </div>
                    </button>
                  );
                })}
              </CardContent>
            </Card>
          </aside>

          <main className="space-y-6">
            {selectedCompetency !== 1 ? (
              <Card className="border-slate-700 bg-slate-900/80">
                <CardHeader>
                  <CardTitle className="text-slate-100">Competency {selectedCompetency}</CardTitle>
                  <CardDescription className="text-slate-400">Prototype placeholder</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Badge className="bg-slate-800 text-slate-300">Coming Soon</Badge>
                  <p className="text-sm text-slate-300">
                    This competency is visible in official order but not yet built for student use in the prototype.
                    Content access remains locked to Competency 1 for testing.
                  </p>
                </CardContent>
              </Card>
            ) : role === "student" ? (
              <>
                <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                  <Card className="border-slate-700 bg-slate-900/80 xl:col-span-2">
                    <CardHeader>
                      <CardTitle className="text-slate-100">Welcome back</CardTitle>
                      <CardDescription className="text-slate-400">Competency 1 is active for testing</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-lg font-semibold">Competency 1 — The Trade and the Training Process</div>
                      <p className="mt-2 text-sm text-slate-300">
                        Your current status: <span className="font-medium text-cyan-300">{competencyStatus}</span>
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-slate-700 bg-slate-900/80">
                    <CardHeader>
                      <CardTitle className="text-slate-100">Overall Progress</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-semibold text-cyan-300">{studentProgress}%</div>
                      <Progress value={studentProgress} className="mt-3 h-2 bg-slate-800" />
                    </CardContent>
                  </Card>

                  <Card className="border-slate-700 bg-slate-900/80">
                    <CardHeader>
                      <CardTitle className="text-slate-100">Class Average</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm text-slate-300">
                      <div className="flex items-center justify-between">
                        <span>Quiz</span>
                        <span>{classAverageQuiz}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Matching</span>
                        <span>{classAverageMatching}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Overall</span>
                        <span>{classAverageCompletion}%</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-slate-700 bg-slate-900/80">
                    <CardHeader>
                      <CardTitle className="text-slate-100">Bookmarks</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-semibold text-cyan-300">{bookmarks.length}</div>
                      <p className="mt-2 text-sm text-slate-400">Saved study items</p>
                    </CardContent>
                  </Card>
                </section>

                <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
                  <Card className="border-slate-700 bg-slate-900/80">
                    <CardHeader>
                      <CardTitle className="text-slate-100">Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-3 md:grid-cols-2">
                      {[
                        ["Last competency visited", lastActivity.competency],
                        ["Last quiz attempted", lastActivity.quiz],
                        ["Last matching attempted", lastActivity.matching],
                        ["Last bookmarked item", lastActivity.bookmark],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
                          <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
                          <div className="mt-2 text-sm text-slate-200">{value}</div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="border-slate-700 bg-slate-900/80">
                    <CardHeader>
                      <CardTitle className="text-slate-100">Bookmarks Panel</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {bookmarks.map((item) => (
                        <div
                          key={item}
                          className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-sm"
                        >
                          <span>{item}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-slate-400 hover:text-cyan-300"
                            onClick={() => toggleBookmark(item)}
                          >
                            Remove
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </section>

                <SectionCard
                  icon={BookOpen}
                  title="1. Overview + Program Objective"
                  action={
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-cyan-300"
                      onClick={() => toggleBookmark("Competency 1 Overview")}
                    >
                      <Bookmark className="mr-2 h-4 w-4" />
                      Bookmark
                    </Button>
                  }
                >
                  <div className="space-y-4 text-sm text-slate-300">
                    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                      <div className="text-xs uppercase tracking-wide text-cyan-400">Competency Number</div>
                      <div className="mt-1 text-lg font-semibold text-slate-100">
                        Competency 1 — The Trade and the Training Process
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                        <div className="text-xs uppercase tracking-wide text-cyan-400">Student Intro</div>
                        <p className="mt-2">{overviewIntro}</p>
                      </div>
                      <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                        <div className="text-xs uppercase tracking-wide text-cyan-400">Why This Matters</div>
                        <p className="mt-2">
                          Heavy vehicle mechanics work on safety-critical systems. Students need a realistic
                          understanding of the trade, the program, and long-term career fit before moving deeper into
                          technical competencies.
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border border-cyan-900/40 bg-cyan-500/5 p-4">
                        <div className="text-xs uppercase tracking-wide text-cyan-400">Official Program Objective</div>
                        <p className="mt-2 font-medium text-slate-100">
                          Determine their suitability for the trade and the training process.
                        </p>
                      </div>
                      <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                        <div className="text-xs uppercase tracking-wide text-cyan-400">Student-Friendly Meaning</div>
                        <p className="mt-2">
                          The student should judge honestly whether heavy vehicle mechanics fits their interests,
                          strengths, working style, and long-term plans.
                        </p>
                      </div>
                    </div>
                  </div>
                </SectionCard>

                <SectionCard icon={Layers} title="2. Theory and Study Content">
                  <div className="space-y-4">
                    {theoryBlocks.map((block) => (
                      <motion.div layout key={block.id} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4">
                        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                          <div className="space-y-3">
                            <div>
                              <h3 className="text-lg font-semibold text-slate-100">{block.title}</h3>
                              <p className="mt-2 text-sm text-slate-300">{block.text}</p>
                            </div>

                            <div className="rounded-2xl border border-cyan-900/40 bg-cyan-500/5 p-3">
                              <div className="text-xs uppercase tracking-wide text-cyan-400">Key Points / Takeaway</div>
                              <ul className="mt-2 space-y-1 text-sm text-slate-300">
                                {block.takeaway.map((item) => (
                                  <li key={item} className="flex gap-2">
                                    <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3">
                              <div className="text-xs uppercase tracking-wide text-cyan-400">Quick Check</div>
                              <p className="mt-2 text-sm text-slate-300">{block.quickCheck}</p>
                            </div>
                          </div>

                          <div className="flex min-w-[170px] flex-col gap-2">
                            <Button
                              className={
                                completedTheory[block.id]
                                  ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                                  : "bg-slate-800 hover:bg-slate-700"
                              }
                              onClick={() =>
                                setCompletedTheory((prev) => ({ ...prev, [block.id]: !prev[block.id] }))
                              }
                            >
                              {completedTheory[block.id] ? "Marked Complete" : "Mark Complete"}
                            </Button>
                            <Button
                              variant="outline"
                              className="border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800"
                              onClick={() => toggleBookmark(block.title)}
                            >
                              <Bookmark className="mr-2 h-4 w-4" />
                              Bookmark
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard icon={PlayCircle} title="3. Videos and Animations">
                  <div className="grid gap-4 md:grid-cols-2">
                    {videos.map((video) => (
                      <div key={video.id} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-base font-semibold text-slate-100">{video.title}</h3>
                            <p className="mt-2 text-sm text-slate-300">{video.description}</p>
                            <div className="mt-3 rounded-2xl border border-cyan-900/40 bg-cyan-500/5 p-3">
                              <div className="text-xs uppercase tracking-wide text-cyan-400">Why it matters</div>
                              <p className="mt-1 text-sm text-slate-300">{video.why}</p>
                            </div>
                          </div>
                          <Badge className={openedVideos[video.title] ? "bg-cyan-500/20 text-cyan-300" : "bg-slate-800 text-slate-400"}>
                            {openedVideos[video.title] ? "Opened" : "Not Opened"}
                          </Badge>
                        </div>

                        <div className="mt-4 rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 p-5 text-center text-sm text-slate-400">
                          Embedded player / external link placeholder
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400" onClick={() => openVideo(video.title)}>
                            Open / Mark Viewed
                          </Button>
                          <Button
                            variant="outline"
                            className="border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800"
                            onClick={() => toggleBookmark(`Video: ${video.title}`)}
                          >
                            Bookmark
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard icon={RefreshCcw} title="4. Flashcards">
                  <div className="mb-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-3 text-sm text-slate-300">
                    Study mode: flip mentally, then mark each card as <span className="text-cyan-300">Known</span> or{" "}
                    <span className="text-cyan-300">Unknown</span>. Section completes when all cards are reviewed.
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {flashcardsSeed.map(([front, back]) => (
                      <div key={front} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4">
                        <div className="text-xs uppercase tracking-wide text-cyan-400">Front</div>
                        <div className="mt-2 text-lg font-semibold text-slate-100">{front}</div>
                        <Separator className="my-4 bg-slate-800" />
                        <div className="text-xs uppercase tracking-wide text-cyan-400">Back</div>
                        <div className="mt-2 text-sm text-slate-300">{back}</div>
                        <div className="mt-4 flex gap-2">
                          <Button
                            size="sm"
                            className="bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                            onClick={() => setReviewedCards((prev) => ({ ...prev, [front]: true }))}
                          >
                            Known
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800"
                            onClick={() => setReviewedCards((prev) => ({ ...prev, [front]: true }))}
                          >
                            Unknown
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard icon={Link2} title="5. Matching Game">
                  <div className="mb-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-3 text-sm text-slate-300">
                    Drag-and-drop is simulated here with dropdown matching for prototype testing. Student must submit
                    and score at least <span className="text-cyan-300">80%</span> to complete this section.
                  </div>

                  <div className="space-y-3">
                    {matchingSeed.map((pair) => (
                      <div key={pair.left} className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 md:grid-cols-[1fr_1fr]">
                        <div>
                          <div className="text-xs uppercase tracking-wide text-cyan-400">Prompt</div>
                          <div className="mt-2 font-medium text-slate-100">{pair.left}</div>
                        </div>

                        <div>
                          <div className="text-xs uppercase tracking-wide text-cyan-400">Match</div>
                          <select
                            className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100"
                            value={matchingSelections[pair.left] || ""}
                            onChange={(e) =>
                              setMatchingSelections((prev) => ({
                                ...prev,
                                [pair.left]: e.target.value,
                              }))
                            }
                          >
                            <option value="">Select a match</option>
                            {matchingSeed.map((option) => (
                              <option key={option.right} value={option.right}>
                                {option.right}
                              </option>
                            ))}
                          </select>
                        </div>

                        {matchingSubmitted && (
                          <div
                            className={`rounded-2xl p-3 text-sm md:col-span-2 ${
                              matchingSelections[pair.left] === pair.right
                                ? "border border-cyan-900/40 bg-cyan-500/5 text-slate-200"
                                : "border border-amber-900/40 bg-amber-500/5 text-slate-200"
                            }`}
                          >
                            <div className="font-medium">
                              {matchingSelections[pair.left] === pair.right ? "Correct match" : `Correct match: ${pair.right}`}
                            </div>
                            {matchingSelections[pair.left] !== pair.right && (
                              <div className="mt-1 text-slate-300">{pair.explain}</div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Button
                      className="bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                      onClick={() => {
                        setMatchingSubmitted(true);
                        setLastActivity((a) => ({ ...a, matching: "C1 Matching Set A" }));
                      }}
                    >
                      Submit Matching
                    </Button>
                    <Badge className="bg-slate-800 text-slate-200">Score: {matchingScore}%</Badge>
                    {matchingSubmitted && (
                      <Badge className={matchingScore >= 80 ? "bg-cyan-500/20 text-cyan-300" : "bg-amber-500/20 text-amber-300"}>
                        {matchingScore >= 80 ? "Pass" : "Below 80%"}
                      </Badge>
                    )}
                  </div>
                </SectionCard>

                <SectionCard icon={ClipboardCheck} title="6. Quizzes">
                  <div className="mb-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs uppercase tracking-wide text-cyan-400">Quiz Mode</div>
                        <div className="mt-1 text-sm text-slate-300">
                          One question at a time. Unlimited attempts. Highest score counts.
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className="bg-slate-800 text-slate-200">Best Score: {bestQuizScore}%</Badge>
                        <Button
                          variant="outline"
                          className="border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800"
                          onClick={resetQuizAttempt}
                        >
                          Restart Attempt
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
                    <div className="mb-3 text-xs uppercase tracking-wide text-cyan-400">
                      Question {quizIndex + 1} of {quizQuestions.length}
                    </div>
                    <h3 className="text-lg font-semibold text-slate-100">{question.question}</h3>

                    <div className="mt-4 grid gap-3">
                      {question.options.map((option, idx) => {
                        const isChosen = quizAnswers[question.id] === idx;
                        return (
                          <button
                            key={option}
                            onClick={() => onAnswerQuiz(idx)}
                            className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                              isChosen
                                ? "border-cyan-500 bg-cyan-500/10 text-slate-100"
                                : "border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>

                    {quizFeedback && (
                      <div
                        className={`mt-4 rounded-2xl p-4 ${
                          quizFeedback.correct
                            ? "border border-cyan-900/40 bg-cyan-500/5"
                            : "border border-amber-900/40 bg-amber-500/5"
                        }`}
                      >
                        <div className="font-medium text-slate-100">{quizFeedback.correct ? "Correct" : "Incorrect"}</div>
                        {!quizFeedback.correct && (
                          <div className="mt-2 text-sm text-slate-300">
                            Correct answer: <span className="font-medium text-cyan-300">{quizFeedback.correctAnswer}</span>
                          </div>
                        )}
                        <div className="mt-2 text-sm text-slate-300">{quizFeedback.explanation}</div>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <Badge className="bg-slate-800 text-slate-200">Current Attempt: {quizCurrentScore}%</Badge>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          className="border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800"
                          disabled={quizIndex === 0}
                          onClick={() => {
                            setQuizIndex((i) => Math.max(i - 1, 0));
                            setQuizFeedback(null);
                          }}
                        >
                          Previous
                        </Button>
                        <Button
                          className="bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                          onClick={() => {
                            setQuizIndex((i) => Math.min(i + 1, quizQuestions.length - 1));
                            setQuizFeedback(null);
                          }}
                        >
                          Next
                        </Button>
                      </div>
                    </div>
                  </div>
                </SectionCard>
              </>
            ) : (
              <>
                <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                  <Card className="border-slate-700 bg-slate-900/80">
                    <CardHeader>
                      <CardTitle className="text-slate-100">Competencies</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-semibold text-cyan-300">24</div>
                    </CardContent>
                  </Card>

                  <Card className="border-slate-700 bg-slate-900/80">
                    <CardHeader>
                      <CardTitle className="text-slate-100">Students</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-semibold text-cyan-300">{students.length}</div>
                    </CardContent>
                  </Card>

                  <Card className="border-slate-700 bg-slate-900/80 xl:col-span-2">
                    <CardHeader>
                      <CardTitle className="text-slate-100">Student Activity Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm text-slate-300">
                      <div className="flex items-center justify-between">
                        <span>Overall completion average</span>
                        <span>{classAverageCompletion}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Quiz average</span>
                        <span>{classAverageQuiz}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Matching average</span>
                        <span>{classAverageMatching}%</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-slate-700 bg-slate-900/80">
                    <CardHeader>
                      <CardTitle className="text-slate-100">Recent Edits</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-semibold text-cyan-300">{initialRecentEdits.length}</div>
                    </CardContent>
                  </Card>
                </section>

                <Tabs defaultValue="content" className="space-y-6">
                  <TabsList className="grid w-full grid-cols-4 rounded-2xl bg-slate-900 p-1">
                    <TabsTrigger value="content">Content Manager</TabsTrigger>
                    <TabsTrigger value="students">Student Management</TabsTrigger>
                    <TabsTrigger value="reports">Reporting</TabsTrigger>
                    <TabsTrigger value="settings">Prototype Settings</TabsTrigger>
                  </TabsList>

                  <TabsContent value="content" className="space-y-6">
                    <Card className="border-slate-700 bg-slate-900/80">
                      <CardHeader>
                        <CardTitle className="text-slate-100">Competency 1 Content Manager</CardTitle>
                        <CardDescription className="text-slate-400">
                          Moderate editing depth with tabbed editing
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Tabs defaultValue="overview" className="space-y-4">
                          <TabsList className="grid w-full grid-cols-4 rounded-2xl bg-slate-950 p-1 md:grid-cols-7">
                            <TabsTrigger value="overview">Overview</TabsTrigger>
                            <TabsTrigger value="theory">Theory</TabsTrigger>
                            <TabsTrigger value="videos">Videos</TabsTrigger>
                            <TabsTrigger value="flashcards">Flashcards</TabsTrigger>
                            <TabsTrigger value="matching">Matching</TabsTrigger>
                            <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
                            <TabsTrigger value="tabsettings">Settings</TabsTrigger>
                          </TabsList>

                          <TabsContent value="overview" className="space-y-4">
                            <div className="grid gap-4 lg:grid-cols-2">
                              <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4">
                                <div className="mb-2 text-sm font-medium text-slate-100">Student intro text</div>
                                <Textarea
                                  value={overviewIntro}
                                  onChange={(e) => setOverviewIntro(e.target.value)}
                                  className="min-h-[180px] border-slate-700 bg-slate-900 text-slate-100"
                                />
                              </div>

                              <div className="space-y-3 rounded-3xl border border-slate-800 bg-slate-950/70 p-4">
                                {Object.keys(sectionVisibility).map((key) => (
                                  <div
                                    key={key}
                                    className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/60 px-3 py-2"
                                  >
                                    <div className="capitalize text-sm text-slate-200">{key}</div>
                                    <div className="flex items-center gap-3">
                                      <div className="flex items-center gap-2 text-xs text-slate-400">
                                        Show
                                        <Switch
                                          checked={sectionVisibility[key]}
                                          onCheckedChange={(v) =>
                                            setSectionVisibility((prev) => ({ ...prev, [key]: v }))
                                          }
                                        />
                                      </div>
                                      <div className="flex items-center gap-2 text-xs text-slate-400">
                                        Publish
                                        <Switch
                                          checked={published[key]}
                                          onCheckedChange={(v) =>
                                            setPublished((prev) => ({ ...prev, [key]: v }))
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </TabsContent>

                          <TabsContent value="theory" className="space-y-3">
                            {theoryBlocks.map((block, idx) => (
                              <div key={block.id} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                                <div className="mb-1 text-xs uppercase tracking-wide text-cyan-400">
                                  Topic Block {idx + 1}
                                </div>
                                <div className="text-base font-semibold text-slate-100">{block.title}</div>
                                <div className="mt-2 text-sm text-slate-300">{block.text}</div>
                              </div>
                            ))}
                          </TabsContent>

                          <TabsContent value="videos" className="space-y-3">
                            {videos.map((video) => (
                              <div key={video.id} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                                <div className="text-base font-semibold text-slate-100">{video.title}</div>
                                <div className="mt-2 text-sm text-slate-300">{video.description}</div>
                                <div className="mt-1 text-sm text-slate-400">Why it matters: {video.why}</div>
                              </div>
                            ))}
                          </TabsContent>

                          <TabsContent value="flashcards" className="space-y-3">
                            {flashcardsSeed.map(([front, back]) => (
                              <div
                                key={front}
                                className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 md:grid-cols-2"
                              >
                                <div>
                                  <div className="text-xs uppercase tracking-wide text-cyan-400">Front</div>
                                  <div className="mt-2 text-slate-100">{front}</div>
                                </div>
                                <div>
                                  <div className="text-xs uppercase tracking-wide text-cyan-400">Back</div>
                                  <div className="mt-2 text-slate-300">{back}</div>
                                </div>
                              </div>
                            ))}
                          </TabsContent>

                          <TabsContent value="matching" className="space-y-3">
                            {matchingSeed.map((pair) => (
                              <div
                                key={pair.left}
                                className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 md:grid-cols-3"
                              >
                                <div className="text-slate-100">{pair.left}</div>
                                <div className="text-slate-300">{pair.right}</div>
                                <div className="text-slate-400">{pair.explain}</div>
                              </div>
                            ))}
                          </TabsContent>

                          <TabsContent value="quizzes" className="space-y-3">
                            {quizQuestions.map((q) => (
                              <div key={q.id} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                                <div className="mb-2 text-xs uppercase tracking-wide text-cyan-400">
                                  {q.type === "mcq" ? "Multiple Choice" : "True / False"}
                                </div>
                                <div className="font-medium text-slate-100">{q.question}</div>
                                <ul className="mt-2 space-y-1 text-sm text-slate-300">
                                  {q.options.map((opt, i) => (
                                    <li key={opt}>
                                      {i + 1}. {opt}
                                    </li>
                                  ))}
                                </ul>
                                <div className="mt-3 text-sm text-cyan-300">Correct: {q.options[q.answer]}</div>
                              </div>
                            ))}
                          </TabsContent>

                          <TabsContent value="tabsettings" className="space-y-3">
                            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-300">
                              Unpublished sections show <span className="text-cyan-300">Coming Soon</span> to students
                              in the final build. This prototype stores section visibility and publishing locally for
                              testing only.
                            </div>
                          </TabsContent>
                        </Tabs>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="students" className="space-y-6">
                    <Card className="border-slate-700 bg-slate-900/80">
                      <CardHeader>
                        <CardTitle className="text-slate-100">Student Management</CardTitle>
                        <CardDescription className="text-slate-400">
                          Add, edit, deactivate, reset password, resend invite, and change class/group
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                          <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">Add Student</Button>
                          {groupOptions.map((group) => (
                            <Button
                              key={group}
                              variant={classFilter === group ? "default" : "outline"}
                              className={
                                classFilter === group
                                  ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                                  : "border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800"
                              }
                              onClick={() => setClassFilter(group)}
                            >
                              {group}
                            </Button>
                          ))}
                        </div>

                        <div className="overflow-hidden rounded-2xl border border-slate-800">
                          <table className="w-full text-sm">
                            <thead className="bg-slate-950 text-slate-300">
                              <tr>
                                <th className="px-4 py-3 text-left">Name</th>
                                <th className="px-4 py-3 text-left">Email</th>
                                <th className="px-4 py-3 text-left">Class / Group</th>
                                <th className="px-4 py-3 text-left">Status</th>
                                <th className="px-4 py-3 text-left">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {classStudents.map((student) => (
                                <tr key={student.id} className="border-t border-slate-800 bg-slate-900/60">
                                  <td className="px-4 py-3 text-slate-100">{student.name}</td>
                                  <td className="px-4 py-3 text-slate-300">{student.email}</td>
                                  <td className="px-4 py-3 text-slate-300">{student.group}</td>
                                  <td className="px-4 py-3">
                                    <Badge
                                      className={
                                        student.status === "active"
                                          ? "bg-cyan-500/20 text-cyan-300"
                                          : "bg-slate-800 text-slate-400"
                                      }
                                    >
                                      {student.status}
                                    </Badge>
                                  </td>
                                  <td className="px-4 py-3">
                                    <div className="flex flex-wrap gap-2">
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800"
                                      >
                                        Edit
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800"
                                        onClick={() =>
                                          setStudents((prev) =>
                                            prev.map((s) =>
                                              s.id === student.id
                                                ? {
                                                    ...s,
                                                    status: s.status === "active" ? "inactive" : "active",
                                                  }
                                                : s
                                            )
                                          )
                                        }
                                      >
                                        {student.status === "active" ? "Deactivate" : "Reactivate"}
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800"
                                        onClick={() => mockResetPassword(student.id)}
                                      >
                                        Reset Password
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800"
                                        onClick={() => mockResendInvite(student.id)}
                                      >
                                        Resend Invite
                                      </Button>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="reports" className="space-y-6">
                    <section className="grid gap-4 md:grid-cols-3">
                      <Card className="border-slate-700 bg-slate-900/80">
                        <CardHeader>
                          <CardTitle className="text-slate-100">Completion Average</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-3xl font-semibold text-cyan-300">{classAverageCompletion}%</div>
                        </CardContent>
                      </Card>
                      <Card className="border-slate-700 bg-slate-900/80">
                        <CardHeader>
                          <CardTitle className="text-slate-100">Quiz Average</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-3xl font-semibold text-cyan-300">{classAverageQuiz}%</div>
                        </CardContent>
                      </Card>
                      <Card className="border-slate-700 bg-slate-900/80">
                        <CardHeader>
                          <CardTitle className="text-slate-100">Matching Average</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-3xl font-semibold text-cyan-300">{classAverageMatching}%</div>
                        </CardContent>
                      </Card>
                    </section>

                    <Card className="border-slate-700 bg-slate-900/80">
                      <CardHeader>
                        <CardTitle className="text-slate-100">Detailed Reporting Table</CardTitle>
                        <CardDescription className="text-slate-400">
                          Filtered by class/group only in prototype
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="mb-4 flex flex-wrap gap-2">
                          {groupOptions.map((group) => (
                            <Button
                              key={group}
                              variant={classFilter === group ? "default" : "outline"}
                              className={
                                classFilter === group
                                  ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                                  : "border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800"
                              }
                              onClick={() => setClassFilter(group)}
                            >
                              {group}
                            </Button>
                          ))}
                        </div>

                        <div className="overflow-hidden rounded-2xl border border-slate-800">
                          <table className="w-full text-sm">
                            <thead className="bg-slate-950 text-slate-300">
                              <tr>
                                <th className="px-4 py-3 text-left">Student</th>
                                <th className="px-4 py-3 text-left">Group</th>
                                <th className="px-4 py-3 text-left">Progress</th>
                                <th className="px-4 py-3 text-left">Quiz</th>
                                <th className="px-4 py-3 text-left">Matching</th>
                              </tr>
                            </thead>
                            <tbody>
                              {classStudents.map((student) => (
                                <tr key={student.id} className="border-t border-slate-800 bg-slate-900/60">
                                  <td className="px-4 py-3 text-slate-100">{student.name}</td>
                                  <td className="px-4 py-3 text-slate-300">{student.group}</td>
                                  <td className="px-4 py-3 text-slate-300">{student.progress}%</td>
                                  <td className="px-4 py-3 text-slate-300">{student.quizAvg}%</td>
                                  <td className="px-4 py-3 text-slate-300">{student.matchingAvg}%</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="settings">
                    <Card className="border-slate-700 bg-slate-900/80">
                      <CardHeader>
                        <CardTitle className="text-slate-100">Prototype Settings</CardTitle>
                        <CardDescription className="text-slate-400">
                          Testing-only behaviour and interface rules
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3 text-sm text-slate-300">
                        <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3">
                          <span>Student login method</span>
                          <Badge className="bg-slate-800 text-slate-200">Email + password</Badge>
                        </div>
                        <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3">
                          <span>Invite / password setup</span>
                          <Badge className="bg-slate-800 text-slate-200">Enabled</Badge>
                        </div>
                        <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3">
                          <span>Forgot password</span>
                          <Badge className="bg-slate-800 text-slate-200">Self-reset + admin reset</Badge>
                        </div>
                        <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3">
                          <span>Theme</span>
                          <Badge className="bg-cyan-500/20 text-cyan-300">Dark slate / steel + teal / cyan</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}