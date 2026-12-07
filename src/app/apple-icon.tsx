import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(155deg, #ffffff 0%, #dcebff 100%)",
          borderBottom: "10px solid #f5a623",
        }}
      >
        <svg
          width="126"
          height="70"
          viewBox="500 70 360 195"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#6fb0ff"
            d="M504 116C600 125 660 170 680 260C560 250 510 190 504 116Z"
          />
          <path
            fill="#6fb0ff"
            d="M856 116C760 125 700 170 680 260C800 250 850 190 856 116Z"
          />
          <path
            fill="#1e6fe3"
            d="M556 120C640 150 680 200 680 260C600 245 550 190 556 120Z"
          />
          <path
            fill="#1e6fe3"
            d="M804 120C720 150 680 200 680 260C760 245 810 190 804 120Z"
          />
          <path
            fill="#f5a623"
            d="M680 76C700 120 705 150 696 170C692 200 684 230 680 260C676 230 668 200 664 170C655 150 660 120 680 76Z"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
