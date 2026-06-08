import React, { useState } from "react";

const Home = () => {
	const [color, setColor] = useState("red");

	return (
		<div className="d-flex flex-column align-items-center mt-5">

			<div
				style={{
					width: "20px",
					height: "100px",
					backgroundColor: "black"
				}}
			></div>

			<div
				className="p-3 rounded"
				style={{ backgroundColor: "black" }}
			>
				<div
					onClick={() => setColor("red")}
					style={{
						width: "100px",
						height: "100px",
						backgroundColor: "red",
						borderRadius: "50%",
						margin: "10px",
						cursor: "pointer",
						boxShadow:
							color === "red"
								? "0 0 30px 10px red"
								: "none"
					}}
				></div>

				<div
					onClick={() => setColor("yellow")}
					style={{
						width: "100px",
						height: "100px",
						backgroundColor: "yellow",
						borderRadius: "50%",
						margin: "10px",
						cursor: "pointer",
						boxShadow:
							color === "yellow"
								? "0 0 30px 10px yellow"
								: "none"
					}}
				></div>

				<div
					onClick={() => setColor("green")}
					style={{
						width: "100px",
						height: "100px",
						backgroundColor: "green",
						borderRadius: "50%",
						margin: "10px",
						cursor: "pointer",
						boxShadow:
							color === "green"
								? "0 0 30px 10px green"
								: "none"
					}}
				></div>
			</div>
		</div>
	);
};

export default Home;
