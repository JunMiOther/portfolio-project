import { Box, Typography } from '@mui/material'
import { makeStyles } from '@mui/styles';
import React from 'react';

const useStyles = makeStyles((theme) => {
    const size = 15;
    const timelineTopMargin = 10;

    return {
        experienceItem: {
            display: 'flex',
        },
        expTimelineTriangle: {
            width: 0,
            height: 0,
            borderStyle: 'solid',
            borderWidth: '10px',
            borderColor: 'transparent',
            borderLeftColor: '#24252C',
            marginTop: `${size / 2}px`,
        },
        expTimeline: {
            position: 'relative',
            width: `${size}px`,
            flexShrink: 0,
        },
        expTimelineLine: {
            margin: 'auto',
            content: '""',
            width: '5px',
            height: '100%',
            backgroundColor: theme.palette.background.default,
            '$experienceItem:nth-child(2)  &': {
                height: `calc(100% - ${timelineTopMargin}px)`,
                marginTop: `${timelineTopMargin}px`,
            },
        },
        expTimelineCircle: {
            position: 'absolute',
            left: 0,
            right: 0,
            top: `${timelineTopMargin}px`,
            margin: 'auto',
            display: 'flex',
            width: `${size}px`,
            height: `${size}px`,
            borderRadius: '50%',
            backgroundColor: theme.palette.background.default,
            border: `3px solid ${theme.palette.secondary.main}`,
        },
        expContent: {
            backgroundImage: 'linear-gradient(159deg, rgb(36, 36, 46) 0%, rgb(36, 39, 41) 100%)',
            background: 'linear-gradient(159deg,#2d2d3a 0%,#2b2b35 100%)',
            boxShadow: 'rgb(12 12 16 / 20%) 0px 3px 8px 0px',
            minWidth: 0,
            flexGrow: 1,
            marginBottom: theme.spacing(3),
            '$experienceItem:last-child &': {
                marginBottom: '0'
            },
        },
        expContentHeader: {
            display: 'flex',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: theme.spacing(1, 2),
            marginBottom: theme.spacing(1.5),
        },
        expContentHeading: {
            flex: '1 1 200px',
        },
        expContentTitleTxt: {
            fontSize: 14,
            fontWeight: 600,
        },
        expContentPositionTxt: {
            fontSize: 13,
            marginTop: theme.spacing(0.5),
        },
        expContentDate: {
            whiteSpace: 'nowrap',
            backgroundColor: '#1a1a22',
            borderRadius: '15px',
            padding: theme.spacing(0.5, 1.5),
            fontSize: 12,
        },
        expContentDetailTxt: {
            fontSize: 14,
        },
    }
})

const ExperienceItem = ({ title, position, date, detail }) => {
    const classes = useStyles();

    return (
        <Box className={classes.experienceItem}>
            <Box className={classes.expContent} p={{ xs: 2, sm: 3 }}>
                <Box className={classes.expContentHeader}>
                    <Box className={classes.expContentHeading}>
                        <Typography className={classes.expContentTitleTxt} color='text.primary'>
                            {title}
                        </Typography>
                        <Typography className={classes.expContentPositionTxt} color='text.third'>
                            {position}
                        </Typography>
                    </Box>
                    <Typography className={classes.expContentDate} color='text.third'>
                        {date}
                    </Typography>
                </Box>
                <Typography className={classes.expContentDetailTxt} color='text.third'>
                    {detail}
                </Typography>
            </Box>
            <Box className={classes.expTimelineTriangle} />
            <Box className={classes.expTimeline} ml={1}>
                <Box className={classes.expTimelineCircle} />
                <Box className={classes.expTimelineLine} />
            </Box>
        </Box>
    )
}

export default ExperienceItem
