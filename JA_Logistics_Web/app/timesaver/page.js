
import {
    Box,
    Container,
    Typography,
    Button,
    Stack,
    Paper,
} from "@mui/material";

import Grid from "@mui/material/Grid";

const sections = [
    {
        number: "01",
        title: "Strategic Thinking",
        description:
            "Every movement matters. You need to think ahead and plan your moves carefully to avoid unnecessary movements.",
    },
    {
        number: "02",
        title: "Limited Space",
        description:
            "The short sidings make it difficult to move the freight cars around. Sometimes you have to move other cars just to reach your destination.",
    },
    {
        number: "03",
        title: "Time Matters",
        description:
            "The objective is to complete the puzzle as quickly as possible, making every second count.",
    },
];

const objectives = [
    "Move all five freight cars to their correct destinations.",
    "Use the locomotive to push and pull the cars.",
    "Work around the limited track lengths.",
    "Plan every movement carefully.",
    "Complete the challenge in the shortest possible time.",
];

const imageStyle = {
    width: "100%",
    display: "block",
    objectFit: "cover",
    borderRadius: 3,
};

export default function Timesaver() {
    return (
        <Box
            sx={{
                bgcolor: "#f5f7fa",
                color: "#071224",
                overflow: "hidden",
            }}
        >
            {/* HERO */}
            <Box
                sx={{
                    minHeight: { xs: 460, md: 580 },
                    display: "flex",
                    alignItems: "center",
                    position: "relative",
                    backgroundImage: `
                        linear-gradient(
                            90deg,
                            rgba(7,18,36,0.95),
                            rgba(7,18,36,0.55)
                        ),
                        url('https://i.postimg.cc/xdSzY51z/timesaver-hero.jpg')
                    `,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <Container maxWidth="lg">
                    <Box sx={{ maxWidth: 700, py: 8 }}>
                        <Typography
                            variant="overline"
                            sx={{
                                color: "#f5c542",
                                fontWeight: 700,
                                letterSpacing: 3,
                            }}
                        >
                            MODEL RAILWAY HISTORY
                        </Typography>

                        <Typography
                            variant="h1"
                            sx={{
                                color: "#fff",
                                fontWeight: 800,
                                fontSize: {
                                    xs: "2.7rem",
                                    md: "4.5rem",
                                },
                                lineHeight: 1.1,
                                mb: 3,
                            }}
                        >
                            John Allen's Timesaver
                        </Typography>

                        <Typography
                            variant="h5"
                            sx={{
                                color: "#e0e5ed",
                                lineHeight: 1.6,
                                mb: 4,
                                fontSize: {
                                    xs: "1.1rem",
                                    md: "1.4rem",
                                },
                            }}
                        >
                            A small railway with a big challenge.
                            Discover the famous switching puzzle
                            that has challenged model railway
                            enthusiasts for generations.
                        </Typography>

                        <Button
                            component="a"
                            href="#history"
                            variant="contained"
                            size="large"
                            sx={{
                                bgcolor: "#f5c542",
                                color: "#071224",
                                fontWeight: 700,
                                px: 4,
                                py: 1.5,
                                "&:hover": {
                                    bgcolor: "#e3b52f",
                                },
                            }}
                        >
                            Discover the history
                        </Button>
                    </Box>
                </Container>
            </Box>

            {/* INTRODUCTION */}
            <Container
                maxWidth="lg"
                sx={{ py: { xs: 7, md: 10 } }}
            >
                <Grid
                    container
                    spacing={{ xs: 4, md: 6 }}
                    sx={{ alignItems: "center" }}
                >
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Typography
                            variant="overline"
                            color="primary"
                            sx={{
                                fontWeight: 700,
                                letterSpacing: 2,
                            }}
                        >
                            THE CLASSIC PUZZLE
                        </Typography>

                        <Typography
                            variant="h3"
                            sx={{
                                fontWeight: 800,
                                mb: 3,
                            }}
                        >
                            What is the Timesaver?
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{
                                lineHeight: 1.9,
                                mb: 2,
                            }}
                        >
                            The Timesaver is a classic model railway
                            switching puzzle created by American
                            model railroad pioneer John Whitby Allen.
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ lineHeight: 1.9 }}
                        >
                            The concept is simple: move a number of
                            freight cars around a compact railway
                            layout and place each one in its correct
                            destination. However, limited track lengths
                            and carefully planned movements make the
                            challenge much harder than it first appears.
                        </Typography>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box
                            component="img"
                            src="https://i.postimg.cc/52036vDF/timesaver-layout.jpg"
                            alt="John Allen's Timesaver railway layout"
                            sx={{
                                ...imageStyle,
                                height: { xs: 260, md: 380 },
                                boxShadow: 5,
                            }}
                        />
                    </Grid>
                </Grid>
            </Container>

            {/* HISTORY */}
            <Box
                id="history"
                sx={{
                    bgcolor: "#071224",
                    color: "#fff",
                    py: { xs: 7, md: 10 },
                }}
            >
                <Container maxWidth="lg">
                    <Grid
                        container
                        spacing={{ xs: 4, md: 6 }}
                        sx={{ alignItems: "center" }}
                    >
                        <Grid size={{ xs: 12, md: 5 }}>
                            <Box
                                component="img"
                                src="https://i.postimg.cc/s2Rhymgp/john-allen.jpg"
                                alt="John Whitby Allen"
                                sx={{
                                    ...imageStyle,
                                    height: { xs: 300, md: 400 },
                                }}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 7 }}>
                            <Typography
                                variant="overline"
                                sx={{
                                    color: "#f5c542",
                                    letterSpacing: 2,
                                    fontWeight: 700,
                                }}
                            >
                                THE MAN BEHIND THE PUZZLE
                            </Typography>

                            <Typography
                                variant="h3"
                                sx={{
                                    fontWeight: 800,
                                    mb: 2,
                                }}
                            >
                                John Whitby Allen
                            </Typography>

                            <Typography
                                variant="h6"
                                sx={{
                                    color: "#c5cfdd",
                                    mb: 3,
                                }}
                            >
                                1913 – 1973
                            </Typography>

                            <Typography
                                sx={{
                                    lineHeight: 1.9,
                                    color: "#dce2eb",
                                    mb: 2,
                                }}
                            >
                                John Allen was an American model
                                railroad enthusiast best known for
                                his highly detailed Gorre & Daphetid
                                model railway.
                            </Typography>

                            <Typography
                                sx={{
                                    lineHeight: 1.9,
                                    color: "#dce2eb",
                                    mb: 2,
                                }}
                            >
                                He developed the Timesaver as a
                                switching puzzle, creating a way for
                                visitors and fellow railway enthusiasts
                                to test their skills.
                            </Typography>

                            <Typography
                                sx={{
                                    lineHeight: 1.9,
                                    color: "#dce2eb",
                                }}
                            >
                                The original Timesaver was published
                                in Model Railroader magazine in
                                November 1972. It has since become
                                one of the most recognisable switching
                                puzzles in the model railway hobby.
                            </Typography>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* HOW IT WORKS */}
            <Container
                maxWidth="lg"
                sx={{ py: { xs: 7, md: 10 } }}
            >
                <Stack
                    spacing={2}
                    sx={{
                        alignItems: "center",
                        textAlign: "center",
                        mb: 6,
                    }}
                >
                    <Typography
                        variant="overline"
                        color="primary"
                        sx={{
                            fontWeight: 700,
                            letterSpacing: 2,
                        }}
                    >
                        UNDERSTANDING THE PUZZLE
                    </Typography>

                    <Typography
                        variant="h3"
                        sx={{ fontWeight: 800 }}
                    >
                        How Does It Work?
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{
                            maxWidth: 700,
                            mx: "auto",
                            lineHeight: 1.8,
                        }}
                    >
                        The original Timesaver uses a compact
                        track layout with five turnouts, several
                        short sidings and a central runaround track.
                    </Typography>
                </Stack>

                <Grid
                    container
                    spacing={{ xs: 4, md: 5 }}
                    sx={{ alignItems: "center" }}
                >
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={2}
                            sx={{
                                p: 2,
                                borderRadius: 3,
                            }}
                        >
                            <Box
                                component="img"
                                src="https://i.postimg.cc/MG8Qx5pB/timesaver-trackplan.jpg"
                                alt="Timesaver original track plan"
                                sx={{
                                    ...imageStyle,
                                    objectFit: "contain",
                                }}
                            />
                        </Paper>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Typography
                            variant="h5"
                            sx={{
                                fontWeight: 700,
                                mb: 2,
                            }}
                        >
                            The objective
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{
                                lineHeight: 1.9,
                                mb: 3,
                            }}
                        >
                            The objective is to move five freight
                            cars from their starting positions to
                            their assigned destinations using a
                            single locomotive.
                        </Typography>

                        <Stack spacing={2}>
                            {objectives.map((item, index) => (
                                <Stack
                                    key={item}
                                    direction="row"
                                    spacing={2}
                                    sx={{ alignItems: "flex-start" }}
                                >
                                    <Box
                                        sx={{
                                            minWidth: 32,
                                            height: 32,
                                            borderRadius: "50%",
                                            bgcolor: "#f5c542",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontWeight: 800,
                                        }}
                                    >
                                        {index + 1}
                                    </Box>

                                    <Typography
                                        color="text.secondary"
                                        sx={{ lineHeight: 1.7 }}
                                    >
                                        {item}
                                    </Typography>
                                </Stack>
                            ))}
                        </Stack>
                    </Grid>
                </Grid>
            </Container>

            {/* CHALLENGE */}
            <Box
                sx={{
                    bgcolor: "#e9edf3",
                    py: { xs: 7, md: 10 },
                }}
            >
                <Container maxWidth="lg">
                    <Stack
                        spacing={2}
                        sx={{
                            alignItems: "center",
                            textAlign: "center",
                            mb: 6,
                        }}
                    >
                        <Typography
                            variant="overline"
                            color="primary"
                            sx={{
                                fontWeight: 700,
                                letterSpacing: 2,
                            }}
                        >
                            MORE THAN JUST A TRAIN
                        </Typography>

                        <Typography
                            variant="h3"
                            sx={{ fontWeight: 800 }}
                        >
                            Why Is It So Challenging?
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{
                                maxWidth: 650,
                                lineHeight: 1.8,
                            }}
                        >
                            The Timesaver may look simple, but every
                            movement matters. Success requires
                            planning, patience and precision.
                        </Typography>
                    </Stack>

                    <Grid container spacing={3}>
                        {sections.map((section) => (
                            <Grid
                                key={section.number}
                                size={{ xs: 12, md: 4 }}
                            >
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 4,
                                        height: "100%",
                                        borderRadius: 3,
                                        border: "1px solid #dce2eb",
                                    }}
                                >
                                    <Typography
                                        color="primary"
                                        sx={{
                                            fontWeight: 800,
                                            mb: 2,
                                        }}
                                    >
                                        {section.number}
                                    </Typography>

                                    <Typography
                                        variant="h5"
                                        sx={{
                                            fontWeight: 800,
                                            mb: 2,
                                        }}
                                    >
                                        {section.title}
                                    </Typography>

                                    <Typography
                                        color="text.secondary"
                                        sx={{ lineHeight: 1.9 }}
                                    >
                                        {section.description}
                                    </Typography>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* LEGO VERSION */}
            <Container
                maxWidth="lg"
                sx={{ py: { xs: 7, md: 10 } }}
            >
                <Grid
                    container
                    spacing={{ xs: 4, md: 6 }}
                    sx={{ alignItems: "center" }}
                >
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Typography
                            variant="overline"
                            color="primary"
                            sx={{
                                fontWeight: 700,
                                letterSpacing: 2,
                            }}
                        >
                            THE LEGO VERSION
                        </Typography>

                        <Typography
                            variant="h3"
                            sx={{
                                fontWeight: 800,
                                mb: 3,
                            }}
                        >
                            The Timesaver with LEGO
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{
                                lineHeight: 1.9,
                                mb: 2,
                            }}
                        >
                            The Timesaver concept is not limited
                            to traditional model railways. It can
                            also be recreated using LEGO trains.
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{
                                lineHeight: 1.9,
                                mb: 3,
                            }}
                        >
                            By combining LEGO tracks, locomotives
                            and freight wagons, the classic switching
                            puzzle can be brought to life in a
                            different way.
                        </Typography>

                        <Typography
                            variant="h6"
                            sx={{ fontWeight: 700 }}
                        >
                            Can you beat the Timesaver?
                        </Typography>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box
                            component="img"
                            src="https://i.postimg.cc/qqGmXqDZ/lego-timesaver.jpg"
                            alt="LEGO train Timesaver layout"
                            sx={{
                                ...imageStyle,
                                height: { xs: 280, md: 380 },
                                boxShadow: 5,
                            }}
                        />
                    </Grid>
                </Grid>
            </Container>

            {/* CTA */}
            <Box
                sx={{
                    bgcolor: "#071224",
                    color: "#fff",
                    py: { xs: 7, md: 9 },
                    textAlign: "center",
                }}
            >
                <Container maxWidth="md">
                    <Typography
                        variant="h3"
                        sx={{
                            fontWeight: 800,
                            mb: 2,
                        }}
                    >
                        Ready for the challenge?
                    </Typography>

                    <Typography
                        sx={{
                            color: "#c5cfdd",
                            lineHeight: 1.8,
                            mb: 4,
                        }}
                    >
                        Discover the fun of railway switching
                        and see how efficiently you can solve
                        the Timesaver.
                    </Typography>

                    <Button
                        component="a"
                        href="/"
                        variant="contained"
                        sx={{
                            bgcolor: "#f5c542",
                            color: "#071224",
                            fontWeight: 700,
                            px: 4,
                            py: 1.5,
                            "&:hover": {
                                bgcolor: "#e3b52f",
                            },
                        }}
                    >
                        Back to homepage
                    </Button>
                </Container>
            </Box>
        </Box>
    );
}
