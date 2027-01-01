import { useEffect, useState } from "react";
import { supabase } from "../supabase";

let visitRequest;

async function registerVisit() {
  const visited = localStorage.getItem("portfolio_visited");

  if (!visited) {
    const { data, error } = await supabase.rpc(
      "increment_views"
    );

    if (error) throw error;

    localStorage.setItem("portfolio_visited", "true");

    return data;
  }

  const { data, error } = await supabase
    .from("portfolio_views")
    .select("views")
    .eq("id", 1)
    .single();

  if (error) throw error;

  return data.views;
}

export default function VisitorCounter() {
  const [views, setViews] = useState(null);

  useEffect(() => {
    let active = true;

    const updateCount = (value) => {
      if (active) {
        setViews((previous) =>
          Math.max(previous ?? 0, Number(value))
        );
      }
    };

    if (!visitRequest) {
      visitRequest = registerVisit().catch((error) => {
        visitRequest = undefined;
        throw error;
      });
    }

    visitRequest
      .then(updateCount)
      .catch(console.error);

    const channel = supabase
      .channel("portfolio-live-views")
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "portfolio_views",
          filter: "id=eq.1",
        },
        (payload) => {
          updateCount(payload.new.views);
        }
      )
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          const { data } = await supabase
            .from("portfolio_views")
            .select("views")
            .eq("id", 1)
            .single();

          if (data) updateCount(data.views);
        }
      });

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="heroViews">
      <span
        className="visitorPulse"
        aria-hidden="true"
      />

      <span
        style={{
          color: "#ffffff",
          fontSize: "14px",
          fontWeight: 700,
        }}
      >
        {views === null
          ? "..."
          : views.toLocaleString()}
      </span>

      <span className="visitorText">
        visits
      </span>
    </div>
  );
}