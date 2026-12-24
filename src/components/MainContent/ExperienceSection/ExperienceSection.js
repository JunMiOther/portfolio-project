import { Box, Grid, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import ExperienceItem from './ExperienceItem';

const useStyles = makeStyles((theme) => {
    return {
        experienceSection: {
            display: 'flex',
        },
        experienceItemTxt: {
            fontSize: 18,
            fontWeight: 600,
        },
    }
})

const ExperienceSection = () => {
    const classes = useStyles();

    return (
        <Box className={classes.experienceSection} mb={3}>
            <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                    <Box>
                        <Typography className={classes.experienceItemTxt} component='div' color='text.primary' mb={3}>
                            Work
                        </Typography>
                        <ExperienceItem
                            title={'IRS Software Solution (M) Sdn. Bhd.'}
                            position={'Software Developer'}
                            date={'2022 – Present'}
                            detail={'Built real-time dashboards and an AI agent that answers business questions with tables and charts.'}
                        />
                        <ExperienceItem
                            title={'NextOn IT Solutions Sdn. Bhd.'}
                            position={'IT Developer (Level II/ Intermediate)'}
                            date={'2018 – 2021'}
                            detail={'Developed and maintained the SignalR WebSocket server and migrated web applications to React.'}
                        />
                        <ExperienceItem
                            title={'Beuniq Sdn. Bhd.'}
                            position={'Game Programmer (Intern)'}
                            date={'2017'}
                            detail={'Prototyped game concepts in Unity and contributed to code reviews and playtesting.'}
                        />
                    </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Box>
                        <Typography className={classes.experienceItemTxt} component='div' color='text.primary' mb={3}>
                            Education
                        </Typography>
                        <ExperienceItem
                            title={'Multimedia University'}
                            position={'Bachelor of Computer Science'}
                            date={'Jun. 2015 – Jun. 2018'}
                            detail={'Major in Game Development and graduated with CGPA of 3.81/first class honors.'}
                        />
                        <ExperienceItem
                            title={'Multimedia University'}
                            position={'Foundation in Information Technology'}
                            date={'Jun. 2014 – Jun. 2015'}
                            detail={'Graduated with CGPA of 3.71/first class honors.'}
                        />
                    </Box>
                </Grid>
            </Grid>
        </Box>
    )
}

export default ExperienceSection
