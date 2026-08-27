import { ROUTESDATA } from "../api/dummyData";
import CardPopularRoutes from "./CardPopularRoutes";
import { CardRoute } from "./Cards";

export default function PopularRoutes() {
  return (
    <div>
      <h1 className="text-3xl font-semibold mbe-10">PopularRoutes</h1>
      <CardPopularRoutes>
        {ROUTESDATA.map((res) => (
          <CardRoute
            key={res.city}
            img={res.img}
            city={res.city}
            price={res.price}
          />
        ))}
      </CardPopularRoutes>
    </div>
  );
}
