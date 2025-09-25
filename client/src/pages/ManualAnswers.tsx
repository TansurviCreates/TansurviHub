import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, Calendar, User } from 'lucide-react';

const ManualAnswers: React.FC = () => {
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);

  const subjects = [
    { 
      id: 'dms', 
      name: 'Database Management System (DMS)', 
      practicals: [
        'Create Database schema for given application',
        'Execute DDL commands to manage Database using SQL',
        'Execute DML Commands to manipulate data using SQL',
        'Execute DCL commands to control the access to data using SQL',
        'Execute TCL Commands to control transactions on data using SQL',
        'Write Queries using Arithmetic operators.',
        'Apply built-in Logical operators on given data',
        'Implement Relational operators to apply various conditions in query',
        'Use Set operators to perform different operations',
        'Execute queries using string functions',
        'Execute queries using Arithmetic functions',
        'Implement queries using Date and Time functions',
        'Implement queries using Aggregate functions',
        'Execute queries for Ordering and Grouping data',
        'Implement SQL queries for Inner and Outer Join',
        'Create and manage Views for faster access on relations.',
        'Implement PL/SQL program using Conditional Statements',
        'Implement PL/SQL program using Iterative Statements',
        'Implement PL/SQL program using Sequential Control',
        'Create Implicit and Explicit Cursors',
        'Implement PL/SQL program based on Exception Handling (Pre-defined exceptions) application',
        'Implement PL/SQL program based on Exception Handling (User-defined exceptions',
        'Create Procedures and stored procedures for modularity',
        'Create functions for given database',
        'Implement triggers for given database'
      ]
    },
    { id: 'dsu', name: 'Data Structure using C (DSU)', practicals: [] },
    { id: 'dte', name: 'Digital Techniques (DTE)', practicals: [] },
    { id: 'oop', name: 'Object Oriented Programming using C++ (OOP)', practicals: [] },
    { 
      id: 'cgr', 
      name: 'Computer Graphics (CGR)', 
      practicals: [
        'Write a C program to draw various graphics objects (Pixel, Circle, Line, Ellipse, Rectangle, Triangle, Polygon) using graphics functions',
        'Write a C program to draw line using DDA algorithm',
        'Write a C program to draw a line using Bresenham\'s algorithm',
        'Write a C program to draw circle using Bresenham\'s algorithm.',
        'Write a C program for Flood fill algorithm of polygon filling.',
        'Write a C program for Boundary fill algorithm of polygon filling.',
        'Write a C program for 2D Translation and Scaling.',
        'Write a C program for 2D Rotation',
        'Write a C program for 2D Reflection and Shear',
        'Write a C program for 3D Translation and Scaling',
        'Write a C program for 3D Rotation',
        'Write a C program for Line Clipping using Cohen-Sutherland algorithm.',
        'Write a C program for Line Clipping using Midpoint Subdivision algorithm.',
        'Write a C program for Sutherland Hodgeman Polygon Clipping.',
        'Write a C program for Bezier Curve.'
      ]
    }
  ];

  const toggleSubject = (subjectId: string) => {
    setExpandedSubject(expandedSubject === subjectId ? null : subjectId);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6" data-testid="text-page-title">
        Manual Answers - Semester 3
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {subjects.map((subject) => (
          <div key={subject.id} className="space-y-4">
            <Card 
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => toggleSubject(subject.id)}
              data-testid={`card-subject-${subject.id}`}
            >
              <CardHeader>
                <CardTitle className="text-lg">{subject.name}</CardTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    <span>Uploaded by Tanmay Chaudhari</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>25 September 2025</span>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {expandedSubject === subject.id && subject.practicals.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 ml-4">
                {subject.practicals.map((practical, index) => (
                  <Card 
                    key={index} 
                    className="hover:shadow-sm transition-shadow"
                    data-testid={`card-practical-${subject.id}-${index + 1}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <Badge variant="secondary" className="mb-2">
                            Practical {index + 1}
                          </Badge>
                          <p className="text-sm text-muted-foreground">
                            {practical}
                          </p>
                        </div>
                        <button 
                          className="flex-shrink-0 p-2 hover:bg-muted rounded-md transition-colors"
                          data-testid={`button-download-${subject.id}-${index + 1}`}
                          title="Download practical"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {expandedSubject === subject.id && subject.practicals.length === 0 && (
              <Card className="ml-4">
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground text-center">
                    Practicals for this subject will be available soon.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManualAnswers;