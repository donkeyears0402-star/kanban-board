import React from "react";
import "./Dashboard.css";

// 과제 대시보드 컴포넌트: 모든 보드의 카드를 모아 전체·완료·오늘 마감·지난 마감 수와 오늘 완료한 과제를 보여줌
export default function Dashboard(props) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const cards = [];
  props.data.forEach((board) => {
    board.card.forEach((card) => cards.push(card));
  });

  const doneCards = cards.filter((card) => card.completed);
  const todayCards = cards.filter(
    (card) =>
      !card.completed &&
      card.date &&
      new Date(card.date + "T00:00").getTime() === today.getTime()
  );
  const lateCards = cards.filter(
    (card) =>
      !card.completed && card.date && new Date(card.date + "T00:00") < today
  );
  const todayDoneCards = doneCards.filter(
    (card) => card.completedDate === today.toDateString()
  );

  return (
    <div className="dashboard local__bootstrap">
      <div className="row g-2">
        <div className="col-6 col-md-3">
          <div className="dashboard__box">
            <span>전체 과제</span>
            <strong>{cards.length}</strong>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="dashboard__box">
            <span>완료</span>
            <strong>{doneCards.length}</strong>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="dashboard__box">
            <span>오늘 마감</span>
            <strong>{todayCards.length}</strong>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="dashboard__box">
            <span>지난 마감</span>
            <strong className="dashboard__late">{lateCards.length}</strong>
          </div>
        </div>
      </div>
      <p className="dashboard__today">
        오늘 완료한 과제:{" "}
        {todayDoneCards.length === 0
          ? "없음"
          : todayDoneCards.map((card) => card.title).join(", ")}
      </p>
    </div>
  );
}
