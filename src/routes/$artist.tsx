import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { RenderCounter } from "@/-components/RenderCounter.tsx";

export const Route = createFileRoute("/$artist")({
  component: RouteComponent,
});

function RouteComponent() {
  //This form prevents the unnecessary re-render
  // const artist = Route.useParams({ select: ({ artist }) => artist });

  const { artist } = Route.useParams();

  console.log("Artist rendered");
  return (
    <div>
      <h1>Artist</h1>
      <div>
        Artist renders: <RenderCounter />
      </div>
      <ul>
        <li>
          <Link to="/$artist/$album" params={{ album: "Album1", artist }}>
            Album 1
          </Link>
        </li>
        <li>
          <Link to="/$artist/$album" params={{ album: "Album2", artist }}>
            Album 2
          </Link>
        </li>
      </ul>
      <p>
        Artist page only listens for changes to the $artist param. But switching
        between the albums still causes this component to re-render.
        <br />
        Currently, to prevent the unnessary re-render you have to use{" "}
        <code>select</code> on <code>Route.useParams</code>
      </p>
      <Outlet />
    </div>
  );
}
