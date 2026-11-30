import { Form } from "react-router";
import { SendIcon } from "lucide-react";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from "~/components/ui/card";
import MessageBubble from "../components/message-bubble";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { useEffect, useState } from "react";
import { SURVEY_ABI } from "../constant";
import { Input } from "~/components/ui/input";
import type { Route } from "./+types/survey";

export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();
  // [2, 1, 0, ...]
  const answers = Object.fromEntries(formData);
  console.log(answers);
};

interface Questions {
  question: string;
  options: string[];
}

const questions: Questions[] = [
  {
    question: "가장 좋아하는 프로그래밍 언어는 무엇인가요?",
    options: ["JavaScript", "TypeScript", "Python", "Go", "Rust"],
  },
  {
    question: "주로 사용하는 개발 환경은 어디인가요?",
    options: ["Windows", "macOS", "Linux", "기타"],
  },
  {
    question: "선호하는 코드 스타일은?",
    options: [
      "간결하고 짧게",
      "명확하고 주석이 많은 스타일",
      "표준 스타일 가이드 준수",
      "팀 규칙에 맞춤",
    ],
  },
  {
    question: "가장 자주 사용하는 버전 관리 툴은?",
    options: ["Git", "SVN", "Mercurial", "기타"],
  },
  {
    question: "협업 시 선호하는 커뮤니케이션 도구는?",
    options: ["Slack", "Discord", "Teams", "Zoom", "기타"],
  },
  {
    question: "프론트엔드 프레임워크 중 가장 선호하는 것은?",
    options: ["React", "Vue", "Angular", "Svelte"],
  },
  {
    question: "코딩할 때 가장 집중이 잘 되는 시간대는?",
    options: ["이른 아침", "오전", "오후", "야간", "새벽"],
  },
  {
    question: "프로젝트를 시작할 때 가장 먼저 하는 일은?",
    options: [
      "요구사항 분석",
      "디자인 구상",
      "폴더 구조 설계",
      "환경 설정",
      "프로토타입 작성",
    ],
  },
  {
    question: "테스트 코드를 작성할 때 선호하는 프레임워크는?",
    options: ["Jest", "Mocha", "Vitest", "Cypress", "Playwright"],
  },
  {
    question: "개발 공부를 주로 어떤 방식으로 하나요?",
    options: [
      "온라인 강의",
      "문서/블로그 읽기",
      "프로젝트 직접 해보기",
      "스터디 참여",
      "유튜브 시청",
    ],
  },
];

export default function Survey({ params }: Route.ComponentProps) {
  const { address } = useAccount();
  const { writeContract } = useWriteContract();

  const { data: questions } = useReadContract({
    address: params.surveyId as `0x${string}`,
    abi: SURVEY_ABI,
    functionName: "getQuestions",
    args: [],
  });

  const { data: answers } = useReadContract({
    address: params.surveyId as `0x${string}`,
    abi: SURVEY_ABI,
    functionName: "getAnswers",
    args: [],
  });

  const { data: target } = useReadContract({
    address: params.surveyId as `0x${string}`,
    abi: SURVEY_ABI,
    functionName: "targetNumber",
    args: [],
  });

  const submitAnswer = (e: React.FormEvent<HTMLFormElement>) => {
    if (!address) {
      alert("Please connect wallet before submiting answer");
      return;
    }
    const formData = new FormData(e.currentTarget);
    const answers: number[] = [];
    for (const value of formData.values()) {
      answers.push(Number(value));
    }
    writeContract({
      address: params.surveyId as `0x${string}`,
      abi: SURVEY_ABI,
      functionName: "submitAnswer",
      args: [
        {
          respondent: address,
          answers,
        },
      ],
    });
  };

  const [counts, setCounts] = useState<Number[][]>([]);
  const [isAnswered, setIsAnswered] = useState(false);

  const countAnswers = () => {
    // 0:[0,0,0] --> 0:[1,0,0]
    // 1:[0,0,1]
    if (!target) return;
    return questions?.map((q, i) => {
      const count = Array.from({ length: q.options.length }).fill(
        0
      ) as number[];
      answers?.map((answer) => count[answer.answers[i]]++);
      // return count;
      return count.map((n) => (n / Number(target)) * 100);
    });
  };

  useEffect(() => {
    if (!answers || !questions || !address) {
      return;
    }
    setIsAnswered(answers.some((answer) => answer.respondent === address));
    const result = countAnswers();
    if (result) {
      setCounts(result);
    }
  }, [answers, questions, address, target]);

  return (
    <div className="grid grid-cols-3 w-screen gap-3">
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle className="font-extrabold text-3xl">
            Sample Survey
          </CardTitle>
          <CardDescription>
            This is a sample survey. Let's join to get rewards
          </CardDescription>
        </CardHeader>
        {isAnswered ? (
          <CardContent className="overflow-y-auto h-[70vh]">
            <h1 className="font-semibold text-xl">Survey Progress</h1>
            <div className="flex flex-col gap-5">
              {questions?.map((q, i) => (
                <div className="flex flex-col">
                  <h1>{q.question}</h1>
                  <div className="flex flex-col pl-2 gap-1">
                    {q.options.map((o, j) => (
                      <div className="flex flex-row justify-center items-center relative">
                        <div className="left-2 absolute text-xs font-semibold">
                          {o}
                        </div>
                        <div className="w-full bg-gray-200 h-5 rounded-full">
                          <div
                            className="bg-blue-400 h-5 rounded-full"
                            style={{ width: `${counts[i]?.[j] ?? 0}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        ) : (
          <CardContent>
            <Form
              onSubmit={(e) => submitAnswer(e)}
              method="post"
              className="grid grid-cols-2"
            >
              {questions?.map((q, i) => (
                <div className="flex flex-col">
                  <span className="mt-5 mb-1">{q.question}</span>
                  {q.options.map((o, j) => (
                    <label className="flex items-center gap-1">
                      <Input
                        type="radio"
                        name={i.toString()}
                        value={j.toString()}
                        className="hidden peer"
                      ></Input>
                      <span className="w-4 h-4 rounded-full border-2 peer-checked:bg-primary"></span>
                      <span className="font-semibold">{o}</span>
                    </label>
                  ))}
                </div>
              ))}
              <Button type="submit">Submit</Button>
            </Form>
          </CardContent>
        )}
      </Card>
      <Card className="col-span-1 flex flex-col">
        <CardHeader>
          <CardTitle>Live Chat</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          {Array.from({ length: 10 }).map(() => (
            <MessageBubble sender={false} />
          ))}
        </CardContent>
        <CardFooter className="w-full">
          <Form className="flex flex-row items-center relative w-full">
            <input
              type="text"
              placeholder="type a message..."
              className="border-1 w-full h-8 rounded-2xl px-2"
            />
            <Button className="flex flex-row justify-center items-center w-6 h-6 absolute right-2">
              <SendIcon />
            </Button>
          </Form>
        </CardFooter>
      </Card>
    </div>
  );
}
