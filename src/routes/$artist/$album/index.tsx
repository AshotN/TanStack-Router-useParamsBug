import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/$artist/$album/")({
  component: RouteComponent,
});

function RouteComponent() {
  const { album } = Route.useParams();

  return (
    <div>
      <h1>Album:{album}</h1>
    </div>
  );
}
