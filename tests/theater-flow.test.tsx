import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { TheaterApp } from "../app/theater/TheaterApp";

async function openFirstRightsScreen(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("button", { name: "극장 안내 보기" }));
  await user.click(screen.getByRole("button", { name: "첫 장면 보기" }));
  await user.click(screen.getByRole("button", { name: "다음 그림" }));
  await user.click(screen.getByRole("button", { name: "지켜져야 할 것 보기" }));
}

describe("내 권리 선택 극장 흐름", () => {
  it("시작 안내에서 실제 경험을 묻지 않고 활동을 시작한다", async () => {
    const user = userEvent.setup();
    render(<TheaterApp />);

    expect(screen.getByRole("heading", { name: "내 권리 선택 극장" })).toBeInTheDocument();
    expect(screen.getByText(/내 이야기를 말하지 않아도 돼요/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "극장 안내 보기" }));
    expect(screen.getByRole("heading", { name: "도움을 받는 방법은 하나가 아니에요" })).toBeInTheDocument();
  });

  it("도움이 급할 때 안내를 열고 닫아도 활동 상태를 유지한다", async () => {
    const user = userEvent.setup();
    render(<TheaterApp />);

    await user.click(screen.getByRole("button", { name: "도움이 급할 때" }));
    expect(screen.getByRole("dialog", { name: "도움이 급할 때" })).toBeInTheDocument();
    expect(screen.getByText(/112/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "안내 닫기" }));
    expect(screen.getByRole("heading", { name: "내 권리 선택 극장" })).toBeInTheDocument();
  });

  it("활동 종료 전에 확인하고 계속하기를 고르면 현재 장면을 유지한다", async () => {
    const user = userEvent.setup();
    render(<TheaterApp />);

    await user.click(screen.getByRole("button", { name: "극장 안내 보기" }));
    await user.click(screen.getByRole("button", { name: "첫 장면 보기" }));
    await user.click(screen.getByRole("button", { name: "활동 끝내기" }));

    expect(screen.getByRole("dialog", { name: "활동을 끝낼까요?" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "계속하기" }));
    expect(screen.getByRole("heading", { name: "내 생각도 들을 차례예요" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "활동 끝내기" }));
    await user.click(within(screen.getByRole("dialog", { name: "활동을 끝낼까요?" })).getByRole("button", { name: "활동 끝내기" }));
    expect(screen.getByRole("heading", { name: "활동을 여기서 끝냈어요" })).toBeInTheDocument();
  });

  it("장면과 연결된 권리 카드 3개와 세부 진행 단계를 보여 준다", async () => {
    const user = userEvent.setup();
    render(<TheaterApp />);

    await user.click(screen.getByRole("button", { name: "극장 안내 보기" }));
    await user.click(screen.getByRole("button", { name: "첫 장면 보기" }));
    await user.click(screen.getByRole("button", { name: "다음 그림" }));
    await user.click(screen.getByRole("button", { name: "지켜져야 할 것 보기" }));

    expect(screen.getByLabelText("현재 진행 1 / 5 장면, 2 / 8 단계 지켜져야 할 것")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /내 생각을 말할 기회/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /내 마음과 이름 지키기/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /안전하게 도움받기/ })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /나의 사진과 정보/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /안전하게 놀기/ })).not.toBeInTheDocument();
  });

  it("새 화면으로 이동하면 제목에 초점을 옮긴다", async () => {
    const user = userEvent.setup();
    render(<TheaterApp />);

    await user.click(screen.getByRole("button", { name: "극장 안내 보기" }));
    expect(screen.getByRole("heading", { name: "도움을 받는 방법은 하나가 아니에요" })).toHaveFocus();
  });

  it("그림을 바꾸면 새 그림 설명을 바로 볼 수 있게 제목에 초점을 옮긴다", async () => {
    const user = userEvent.setup();
    render(<TheaterApp />);

    await user.click(screen.getByRole("button", { name: "극장 안내 보기" }));
    await user.click(screen.getByRole("button", { name: "첫 장면 보기" }));
    await user.click(screen.getByRole("button", { name: "다음 그림" }));

    expect(screen.getByRole("heading", { name: "내 생각도 들을 차례예요" })).toHaveFocus();
    expect(screen.getByLabelText("2개 그림 중 2번째")).toBeInTheDocument();
  });

  it("권리 피드백을 자연스러운 목록으로 보여 준다", async () => {
    const user = userEvent.setup();
    render(<TheaterApp />);

    await openFirstRightsScreen(user);
    await user.click(screen.getByRole("button", { name: /내 생각을 말할 기회/ }));

    expect(screen.getByRole("status")).toHaveTextContent(
      "이 장면에서는 다음을 함께 지켜요: 내 마음과 이름 지키기, 내 생각을 말할 기회.",
    );
    expect(screen.getByRole("status")).not.toHaveTextContent("지키기과");
  });

  it("5개 장면을 끝내면 축하 모달에서 처음부터 다시 시작할 수 있다", async () => {
    const user = userEvent.setup();
    render(<TheaterApp />);

    await user.click(screen.getByRole("button", { name: "극장 안내 보기" }));
    await user.click(screen.getByRole("button", { name: "첫 장면 보기" }));
    for (let index = 0; index < 5; index += 1) {
      await user.click(screen.getByRole("button", { name: /이 장면 건너뛰기/ }));
    }

    expect(screen.getByRole("dialog", { name: /5개 장면을 모두 살펴봤어요/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "종료" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "처음부터 다시" }));
    expect(screen.queryByRole("dialog", { name: /5개 장면을 모두 살펴봤어요/ })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "내 권리 선택 극장" })).toBeInTheDocument();
  });

  it("5개 장면 완료 모달에서 종료를 고르면 종료 화면으로 이동한다", async () => {
    const user = userEvent.setup();
    render(<TheaterApp />);

    await user.click(screen.getByRole("button", { name: "극장 안내 보기" }));
    await user.click(screen.getByRole("button", { name: "첫 장면 보기" }));
    for (let index = 0; index < 5; index += 1) {
      await user.click(screen.getByRole("button", { name: /이 장면 건너뛰기/ }));
    }

    await user.click(screen.getByRole("button", { name: "종료" }));
    expect(screen.getByRole("heading", { name: "활동을 여기서 끝냈어요" })).toBeInTheDocument();
  });
});
